import React, { useEffect, useState, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// FIX: Marker Leaflet tidak muncul di React → harus set icon manual
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});


export default function Missions() {
  const BASE = "http://localhost/aidconnect_project/api";

  const [missions, setMissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [adminToken, setAdminToken] = useState(localStorage.getItem("admin_token") || "");
  const [newMission, setNewMission] = useState({
    title: "",
    description: "",
    meeting_point: "",
    meeting_lat: "",
    meeting_lng: "",
    meeting_time: ""
  });

  const [selectedMissionMembers, setSelectedMissionMembers] = useState([]);
  const [notifLastId, setNotifLastId] = useState(null);

  const listIntervalRef = useRef(null);
  const mapRef = useRef(null);
  const adminPickMapRef = useRef(null);
  const adminMarkerRef = useRef(null);

  // ⭕ FIXED: useEffect normal
  useEffect(() => {
    loadMissions();
    listIntervalRef.current = setInterval(loadMissions, 20000);
    return () => clearInterval(listIntervalRef.current);
  }, []);

  // ⭕ FIXED: Notification useEffect TIDAK TUMPUK
  useEffect(() => {
    if (missions.length === 0) return;

    const latest = missions[0].id;

    if (notifLastId && latest !== notifLastId) {
      const m = missions[0];

      if (Notification.permission === "granted") {
        new Notification("Misi Baru: " + m.title, {
          body: m.description || m.meeting_point
        });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(p => {
          if (p === "granted") {
            new Notification("Misi Baru: " + m.title, {
              body: m.description || m.meeting_point
            });
          }
        });
      }
    }
    setNotifLastId(latest);
  }, [missions]);

  // Map utama
  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map("missions-map").setView([0, 20], 2);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(mapRef.current);
    }

    const map = mapRef.current;

    map.eachLayer(layer => {
      if (layer instanceof L.Marker) map.removeLayer(layer);
    });

    const points = [];

    missions.forEach(m => {
      if (m.meeting_lat && m.meeting_lng) {
        const lat = parseFloat(m.meeting_lat);
        const lng = parseFloat(m.meeting_lng);

        points.push([lat, lng]);

        const marker = L.marker([lat, lng]).addTo(map);
        marker.bindPopup(`
          <b>${m.title}</b><br>
          ${m.meeting_point || ""}<br>
          <small>${m.meeting_time || ""}</small><br>
          Status: ${m.status}<br>
          <button onclick="window.__joinMissionFromPopup(${m.id})">Ikut Misi</button>
        `);
      }
    });

    if (points.length) {
      map.fitBounds(L.latLngBounds(points), { padding: [40, 40] });
    }

    window.__joinMissionFromPopup = (mid) => handleJoin(mid);

  }, [missions]);

  // Admin pick map
  useEffect(() => {
    if (!adminPickMapRef.current) {
      adminPickMapRef.current = L.map("admin-pick-map", {
        center: [0, 20],
        zoom: 2,
        attributionControl: false
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(adminPickMapRef.current);

      adminPickMapRef.current.on("click", (e) => {
        const { lat, lng } = e.latlng;

        setNewMission(prev => ({ ...prev, meeting_lat: lat.toFixed(6), meeting_lng: lng.toFixed(6) }));

        if (adminMarkerRef.current) {
          adminPickMapRef.current.removeLayer(adminMarkerRef.current);
        }

        adminMarkerRef.current = L.marker([lat, lng]).addTo(adminPickMapRef.current);
      });
    }
  }, []);

  const loadMissions = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE}/list_missions.php`);
      const j = await res.json();
      setMissions(Array.isArray(j) ? j : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const submitMission = async (e) => {
    e.preventDefault();
    const token = adminToken || prompt("Masukkan admin token untuk buat misi:");
    if (!token) return alert("Token diperlukan");

    const fd = new FormData();
    fd.append("token", token);
    fd.append("title", newMission.title);
    fd.append("description", newMission.description);
    fd.append("meeting_point", newMission.meeting_point);
    fd.append("meeting_lat", newMission.meeting_lat);
    fd.append("meeting_lng", newMission.meeting_lng);
    fd.append("meeting_time", newMission.meeting_time);

    const res = await fetch(`${BASE}/create_mission.php`, { method: "POST", body: fd });
    const j = await res.json();

    if (j.success) {
      localStorage.setItem("admin_token", token);
      setAdminToken(token);
      setNewMission({
        title: "", description: "", meeting_point: "",
        meeting_lat: "", meeting_lng: "", meeting_time: ""
      });

      if (adminMarkerRef.current) {
        adminPickMapRef.current.removeLayer(adminMarkerRef.current);
        adminMarkerRef.current = null;
      }

      loadMissions();
      alert("Misi dibuat.");
    } else {
      alert("Gagal: " + (j.error || "unknown"));
    }
  };

  const handleJoin = async (mission_id) => {
    const name = prompt("Masukkan nama Anda:");
    if (!name) return;

    const phone = prompt("Masukkan no. telepon (opsional):") || "";

    const fd = new FormData();
    fd.append("mission_id", mission_id);
    fd.append("name", name);
    fd.append("phone", phone);

    const res = await fetch(`${BASE}/join_mission.php`, { method: "POST", body: fd });
    const j = await res.json();

    if (j.success) {
      alert("Anda berhasil ikut misi!");
      loadMissions();
    } else {
      alert("Gagal ikut: " + (j.error || "unknown"));
    }
  };

  const viewMembers = async (id) => {
    const res = await fetch(`${BASE}/list_mission_members.php?mission_id=${id}`);
    const j = await res.json();
    setSelectedMissionMembers(j || []);

    if (!(j || []).length) {
      alert("Belum ada peserta.");
    } else {
      alert((j || []).map(x => `${x.name} (${x.phone || "-"})`).join("\n"));
    }
  };

  const setStatusAdmin = async (id, status) => {
    const token = adminToken || prompt("Masukkan admin token:");
    if (!token) return;

    const fd = new FormData();
    fd.append("token", token);
    fd.append("id", id);
    fd.append("status", status);

    const res = await fetch(`${BASE}/update_mission_status.php`, { method: "POST", body: fd });
    const j = await res.json();

    if (j.success) {
      localStorage.setItem("admin_token", token);
      alert("Status berhasil diupdate.");
      loadMissions();
    } else {
      alert("Gagal update: " + (j.error || "unknown"));
    }
  };

  return (
    <div>
      <h3>Misi — Koordinasi Penyaluran & Evakuasi</h3>

      <div id="missions-map" style={{ height: 400 }}></div>

      <h5 className="mt-3">Daftar Misi</h5>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Judul</th>
            <th>Titik Kumpul</th>
            <th>Waktu</th>
            <th>Status</th>
            <th>Peserta</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {missions.map(m => (
            <tr key={m.id}>
              <td><b>{m.title}</b><br/><small>{m.description}</small></td>
              <td>{m.meeting_point || `${m.meeting_lat}, ${m.meeting_lng}`}</td>
              <td>{m.meeting_time || '-'}</td>
              <td>{m.status}</td>
              <td>{m.members_count || 0}</td>
              <td>
                <button className="btn btn-sm btn-success me-1" onClick={() => handleJoin(m.id)}>Ikut</button>
                <button className="btn btn-sm btn-info me-1" onClick={() => viewMembers(m.id)}>Peserta</button>
                <button className="btn btn-sm btn-secondary" onClick={() => {
                  if (m.meeting_lat) {
                    mapRef.current.flyTo([parseFloat(m.meeting_lat), parseFloat(m.meeting_lng)], 12);
                  }
                }}>Zoom</button>

                <select className="ms-2" defaultValue=""
                  onChange={(e) => {
                    const v = e.target.value;
                    if (!v) return;
                    if (!confirm(`Ubah status ke "${v}"?`)) return;
                    setStatusAdmin(m.id, v);
                    e.target.value = "";
                  }}>
                  <option value="">-- atur status (admin) --</option>
                  <option value="pending">pending</option>
                  <option value="ongoing">ongoing</option>
                  <option value="finished">finished</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr/>

      <h4>Admin — Buat Misi Baru</h4>

      <div style={{ display: "flex", gap: 12 }}>
        <form onSubmit={submitMission} style={{ flex: 1 }}>
          <label>Judul</label>
          <input className="form-control mb-2" value={newMission.title} onChange={e => setNewMission({ ...newMission, title: e.target.value })} required />

          <label>Deskripsi</label>
          <textarea className="form-control mb-2" value={newMission.description} onChange={e => setNewMission({ ...newMission, description: e.target.value })} />

          <label>Titik Kumpul</label>
          <input className="form-control mb-2" value={newMission.meeting_point} onChange={e => setNewMission({ ...newMission, meeting_point: e.target.value })} />

          <div style={{ display: "flex", gap: 6 }}>
            <input className="form-control mb-2" placeholder="lat"
              value={newMission.meeting_lat}
              onChange={e => setNewMission({ ...newMission, meeting_lat: e.target.value })}
            />
            <input className="form-control mb-2" placeholder="lng"
              value={newMission.meeting_lng}
              onChange={e => setNewMission({ ...newMission, meeting_lng: e.target.value })}
            />
          </div>

          <label>Waktu Berkumpul</label>
          <input type="datetime-local" className="form-control mb-3"
            value={newMission.meeting_time}
            onChange={e => setNewMission({ ...newMission, meeting_time: e.target.value })}
          />

          <button className="btn btn-primary">Buat Misi</button>
        </form>

        <div style={{ width: 360 }}>
          <div id="admin-pick-map" style={{ height: 300, border: "1px solid #ccc" }}></div>
          <small>
            Koordinat: {newMission.meeting_lat || "-"}, {newMission.meeting_lng || "-"}
          </small>
        </div>
      </div>
    </div>
  );
}
