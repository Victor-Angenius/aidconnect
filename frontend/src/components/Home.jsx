import React, { useEffect, useState, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";


// FIX ICON LEAFLET
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL('leaflet/dist/images/marker-icon-2x.png', import.meta.url).toString(),
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).toString(),
  shadowUrl: new URL('leaflet/dist/images/marker-shadow.png', import.meta.url).toString(),
});

// 🌈 NEW PIXEL-FANTASY BACKGROUND (FULL PAGE + FANTASTIS)
const backgroundStyle = `
.pixel-bg {
  min-height: 100vh;
  padding: 20px;

  /* Layer 1: Soft pastel gradient */
  background: linear-gradient(135deg, #ffe6ff, #d1e9ff, #e2ffe7);

  /* Layer 2: Pixel grid overlay */
  background-image:
    linear-gradient(#00000020 1px, transparent 1px),
    linear-gradient(90deg, #00000020 1px, transparent 1px),
    linear-gradient(135deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0) 70%);
  background-size: 
    40px 40px, 
    40px 40px, 
    100% 100%;

  /* Glow effect */
  box-shadow: inset 0 0 80px #a86cff66, inset 0 0 160px #4ecdc455;

  animation: dreamyFlow 12s ease-in-out infinite alternate;
}

/* Gentle animated hue movement */
@keyframes dreamyFlow {
  0% {
    background-position: 0 0, 0 0, 0 0;
    filter: hue-rotate(0deg);
  }
  100% {
    background-position: 40px 40px, -40px -40px, 0 0;
    filter: hue-rotate(25deg);
  }
}

/* Pixel Table, List, Titles (unchanged) */
.pixel-table {
  width: 100%;
  border-collapse: collapse;
  font-family: "Press Start 2P", monospace;
  font-size: 11px;
  color: #ffeaff;
  background: #787878ff;
  border: 4px solid #7a00ff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 0 15px #9b00ff77;
}

.pixel-table th {
  background: #8a8a8aff;
  color: #fff;
  padding: 12px;
  border-bottom: 3px solid #5200b8;
  text-shadow: 2px 2px #000;
}

.pixel-table td {
  padding: 10px;
  background: #005c3fff;
  border-bottom: 2px solid #55008e;
  color: #f6cdff;
}

.pixel-table tr:nth-child(even) td {
  background: #027b55ff;
}

.pixel-table tr:hover td {
  background: #6c6c6cff;
  color: #fff;
  box-shadow: inset 0 0 10px #ff9dff;
}

.pixel-list {
  list-style: none;
  padding: 0;
  font-family: "Press Start 2P", monospace;
  font-size: 12px;
}

.pixel-list li {
  background: #585858ff;
  border: 3px solid #4ecdc4;
  margin-bottom: 8px;
  padding: 10px;
  border-radius: 10px;
  color: #cafffd;
  box-shadow: 0 0 10px #4ecdc455;
  transition: 0.2s;
}

.pixel-list li:hover {
  background: #4ecdc4;
  color: #000;
}

.section-title {
  font-family: "Press Start 2P", monospace;
  font-size: 15px;
  margin-bottom: 12px;
  margin-top: 20px;
  text-shadow: 2px 2px #000;
  padding-bottom: 6px;
}

.section-title-red { color: #ff6b6b; }
.section-title-cyan { color: #4ecdc4; }
.section-title-yellow { color: #ffe66d; }
`;

export default function Home() {
  const BASE = "http://localhost/aidconnect_project/api";

  const [reports, setReports] = useState([]);
  const [vols, setVols] = useState([]);
  const [dons, setDons] = useState([]);
  const [globalDisasters, setGlobalDisasters] = useState([]);
  const [missions, setMissions] = useState([]);
  const [filter, setFilter] = useState({
    EQ: true,
    TC: true,
    FL: true,
    VO: true,
    OT: true,
  });

  const mapRef = useRef(null);

  const formatTime = (t) => {
    if (!t) return "-";
    const d = new Date(t);
    return d.toLocaleString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const pixelBox = (color) => ({
    background: "#1e1e1eaa",
    border: `3px solid ${color}`,
    borderRadius: "12px",
    boxShadow: `0 0 14px ${color}55`,
    fontFamily: "'Press Start 2P', monospace",
    padding: "22px 10px",
    textAlign: "center",
    cursor: "pointer",
    transition: "0.2s",
  });

  const pixelTitle = (color) => ({
    fontSize: "12px",
    color: color,
    marginBottom: "12px",
    letterSpacing: "1px",
  });

  const pixelNumber = {
    fontSize: "32px",
    color: "#fff",
    textShadow: "3px 3px #000",
  };

  // FETCH LOCAL DATA
  const loadLocalReports = async () => {
    try {
      const r = await fetch(`${BASE}/list_reports.php`).then((res) => res.json());
      setReports(Array.isArray(r) ? r : []);
    } catch (err) {}
  };
  const loadVols = async () => {
    try {
      const v = await fetch(`${BASE}/list_volunteers.php`).then((res) => res.json());
      setVols(Array.isArray(v) ? v : []);
    } catch (err) {}
  };
  const loadDons = async () => {
    try {
      const d = await fetch(`${BASE}/list_donations.php`).then((res) => res.json());
      setDons(Array.isArray(d) ? d : []);
    } catch (err) {}
  };
  const loadMissions = async () => {
    try {
      const m = await fetch(`${BASE}/list_missions.php`).then((res) => res.json());
      setMissions(Array.isArray(m) ? m : []);
    } catch (err) {}
  };

  const loadGlobalDisasters = async () => {
    try {
      const g = await fetch("https://www.gdacs.org/gdacsapi/api/events/geteventlist/ALL")
        .then((res) => res.json());
      setGlobalDisasters(g?.events || []);
    } catch (err) {}
  };

  useEffect(() => {
    loadLocalReports();
    loadVols();
    loadDons();
    loadMissions();
    loadGlobalDisasters();

    const interval = setInterval(loadGlobalDisasters, 30000);
    return () => clearInterval(interval);
  }, []);

  // MAP SYNC
  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map("map-container").setView([0, 20], 2);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
      }).addTo(mapRef.current);
    }

    const map = mapRef.current;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) map.removeLayer(layer);
    });

    const allPoints = [];

    // Local Reports on Map
    reports.forEach((r) => {
      if (r.lat && r.lng) {
        const lat = parseFloat(r.lat);
        const lng = parseFloat(r.lng);

        L.marker([lat, lng]).addTo(map).bindPopup(`
          <b>${r.name}</b><br>
          ${r.description}<br>
          <i>${formatTime(r.created_at)}</i>
        `);

        allPoints.push([lat, lng]);
      }
    });

    // Global GDACS Events
    globalDisasters.forEach((ev) => {
      const type = ["EQ", "TC", "FL", "VO"].includes(ev.eventtype)
        ? ev.eventtype
        : "OT";

      if (!filter[type]) return;

      if (ev.latitude && ev.longitude) {
        const lat = parseFloat(ev.latitude);
        const lng = parseFloat(ev.longitude);
        allPoints.push([lat, lng]);

        const iconUrl =
          type === "EQ"
            ? "/icons/eq.png"
            : type === "TC"
            ? "/icons/tc.png"
            : type === "FL"
            ? "/icons/fl.png"
            : type === "VO"
            ? "/icons/vo.png"
            : "/icons/ot.png";

        L.marker([lat, lng], {
          icon: L.icon({ iconUrl, iconSize: [32, 32] }),
        }).addTo(map).bindPopup(`
          <b>${ev.eventname}</b><br>
          Type: ${ev.eventtype}<br>
          Level: ${ev.severity}<br>
          Country: ${ev.country}
        `);
      }
    });

    if (allPoints.length > 0) {
      map.fitBounds(L.latLngBounds(allPoints), { padding: [40, 40] });
    }
  }, [reports, globalDisasters, filter]);

  return (
    <div className="pixel-bg">
      <style>{backgroundStyle}</style>

      {/* STATS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {[
          { title: "LAPORAN", value: reports.length, color: "#ff6b6b" },
          { title: "RELAWAN", value: vols.length, color: "#4ecdc4" },
          { title: "DONASI", value: dons.length, color: "#ffe66d" },
          { title: "MISI", value: missions.length, color: "#70a1ff" },
        ].map((box, i) => (
          <div
            key={i}
            style={pixelBox(box.color)}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={pixelTitle(box.color)}>{box.title}</div>
            <div style={pixelNumber}>{box.value}</div>
          </div>
        ))}
      </div>

      {/* MAP */}
      <h5 style={{ fontFamily: "'Press Start 2P'", color: "#4ecdc4" }}>
        🌍 Peta Bencana Global + Laporan Lokal
      </h5>

      <div
        id="map-container"
        style={{
          height: "400px",
          width: "100%",
          borderRadius: "10px",
          overflow: "hidden",
          border: "3px solid #4ecdc4",
          boxShadow: "0 0 12px #4ecdc455",
          marginBottom: "30px",
        }}
      ></div>

      {/* TABLE REPORT */}
      <h5 className="section-title section-title-red">📢 REPORTS</h5>
      <table className="pixel-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Deskripsi</th>
            <th>Status</th>
            <th>Waktu</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.name}</td>
              <td>{r.description}</td>
              <td>{r.status}</td>
              <td>{formatTime(r.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* VOLUNTEERS */}
      <h5 className="section-title section-title-cyan">🧑‍🤝‍🧑 VOLUNTEERS</h5>
      <ul className="pixel-list">
        {vols.map((v) => (
          <li key={v.id}>
            {v.name} — {v.skills}
          </li>
        ))}
      </ul>

      {/* DONATIONS */}
      <h5 className="section-title section-title-yellow">💰 DONATIONS</h5>
      <ul className="pixel-list">
        {dons.map((d) => (
          <li key={d.id}>
            {d.donor_name} — {d.type} — {d.details}
          </li>
        ))}
      </ul>

      {/* GALLERY */}
      <h5 className="section-title section-title-yellow">🖼 GALLERY AIDCONNECT</h5>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "15px",
          marginBottom: "30px",
        }}
      >
        {["/1.jpg", "/2.jpg", "/3.jpg", "/4.jpg", "/5.jpg"].map((src, i) => (
          <img
            key={i}
            src={src}
            alt="gallery"
            style={{
              width: "100%",
              borderRadius: "10px",
              border: "3px solid #4ecdc4",
              boxShadow: "0 0 10px #4ecdc455",
              imageRendering: "pixelated",
            }}
          />
        ))}
      </div>

      {/* ABOUT */}
      <h5 className="section-title section-title-cyan">ℹ️ TENTANG AIDCONNECT</h5>
      <div
        style={{
          background: "#1e1e1eaa",
          padding: "20px",
          border: "3px solid #4ecdc4",
          borderRadius: "12px",
          boxShadow: "0 0 12px #4ecdc455",
          fontFamily: "'Press Start 2P'",
          fontSize: "12px",
          lineHeight: "20px",
          color: "#d9fff7",
          marginBottom: "40px",
        }}
      >
        AidConnect adalah platform bantuan sosial dan tanggap darurat yang
        menghubungkan relawan, masyarakat yang membutuhkan, dan donatur dalam
        satu ekosistem digital terpadu. Platform ini membantu mempercepat
        distribusi bantuan, meningkatkan transparansi, serta memberikan informasi
        real-time mengenai bencana lokal maupun global.
        <br/><br/>
        Misi kami adalah menciptakan jembatan teknologi yang memudahkan siapa
        saja untuk menolong sesama.
      </div>

      {/* HOSPITAL */}
      <h5 className="section-title section-title-red">🏥 RUMAH SAKIT TERDEKAT (GPS)</h5>
      <button
        onClick={() => {
          if (!navigator.geolocation) return alert("GPS tidak tersedia");
          navigator.geolocation.getCurrentPosition((pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            window.open(`https://www.google.com/maps/search/hospital/@${lat},${lng},15z`);
          });
        }}
        style={{
          padding: "14px",
          width: "100%",
          background: "#4ecdc4",
          border: "3px solid #00a896",
          borderRadius: "12px",
          fontFamily: "'Press Start 2P'",
          cursor: "pointer",
          marginBottom: "35px",
        }}
      >
        🔍 Cari Rumah Sakit Terdekat
      </button>

      {/* WEATHER */}
      <h5 className="section-title section-title-yellow">⛅ PREDIKSI CUACA (INDONESIA)</h5>
      <button
        onClick={async () => {
          if (!navigator.geolocation) return alert("GPS tidak tersedia");

          navigator.geolocation.getCurrentPosition(async (pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;

            const w = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&hourly=temperature_2m,cloudcover,windspeed_10m`
            ).then((r) => r.json());

            const temp = w?.hourly?.temperature_2m?.[0];
            const cloud = w?.hourly?.cloudcover?.[0];
            const wind = w?.hourly?.windspeed_10m?.[0];

            alert(
              "Cuaca Sekarang:\n" +
              `🌡 Suhu: ${temp}°C\n` +
              `☁️ Awan: ${cloud}%\n` +
              `💨 Angin: ${wind} km/j`
            );
          });
        }}
        style={{
          padding: "14px",
          width: "100%",
          background: "#ffe66d",
          border: "3px solid #bfa432",
          borderRadius: "12px",
          fontFamily: "'Press Start 2P'",
          cursor: "pointer",
        }}
      >
        📡 Gunakan GPS untuk Prediksi Cuaca
      </button>

      <br/><br/>
    </div>
  );
}