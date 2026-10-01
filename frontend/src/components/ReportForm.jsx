import React from "react";

export default function ReportForm() {
  const [status, setStatus] = React.useState("");
  const [loadingLocation, setLoadingLocation] = React.useState(false);

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Browser kamu tidak support GPS.");
      return;
    }

    setLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        document.querySelector("input[name=lat]").value = pos.coords.latitude;
        document.querySelector("input[name=lng]").value = pos.coords.longitude;
        setLoadingLocation(false);
      },
      (err) => {
        alert("Gagal ambil lokasi: " + err.message);
        setLoadingLocation(false);
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Mengirim...");

    const fd = new FormData(e.target);

    try {
      const res = await fetch(
        "http://localhost/aidconnect_project/api/report.php",
        {
          method: "POST",
          body: fd,
        }
      );

      const j = await res.json();

      if (j.success) {
        setStatus("Terkirim! ID: " + j.id);
        e.target.reset();
      } else {
        setStatus("Gagal: " + (j.error || "unknown"));
      }
    } catch (err) {
      setStatus("Error: " + err.message);
    }
  };

  return (
    <div className="pixel-wrap">
      {/* PIXEL STYLE INTERNAL CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

        .pixel-wrap {
          max-width: 600px;
          margin: 30px auto;
          padding: 20px;
          background: #f7f1ff;
          border: 6px solid #b8a8ff;
          border-radius: 0;
          box-shadow: 6px 6px 0px #d6c5ff;
          font-family: 'Press Start 2P', cursive;
        }

        h3 {
          font-size: 18px;
          text-align: center;
          margin-bottom: 25px;
          color: #7a52ff;
        }

        label {
          font-size: 12px;
          margin-bottom: 6px;
          display: block;
          color: #5b40d1;
        }

        .pixel-input {
          width: 100%;
          padding: 10px;
          border: 4px solid #c9bfff;
          background: #ffffff;
          font-family: 'Press Start 2P';
          font-size: 12px;
          box-shadow: 4px 4px 0 #c2b3ff;
          outline: none;
        }

        .pixel-input:focus {
          border-color: #8e77ff;
          box-shadow: 4px 4px 0 #8e77ff;
        }

        textarea.pixel-input {
          height: 80px;
          resize: none;
        }

        .pixel-btn {
          display: inline-block;
          width: 100%;
          text-align: center;
          padding: 12px;
          border: 4px solid #a98cff;
          background: #dcd3ff;
          font-family: 'Press Start 2P';
          font-size: 12px;
          cursor: pointer;
          box-shadow: 4px 4px 0 #a98cff;
        }

        .pixel-btn:hover {
          background: #c5b5ff;
        }

        .pixel-btn:active {
          box-shadow: 0px 0px 0 #a98cff;
          transform: translate(4px, 4px);
        }

        .status-text {
          margin-top: 20px;
          font-size: 11px;
          color: #5535d6;
          text-align: center;
          word-break: break-word;
        }

        .row-flex {
          display: flex;
          gap: 10px;
        }

        .row-flex > div {
          flex: 1;
        }
      `}</style>

      <h3>Laporan Bencana</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Nama</label>
          <input name="name" className="pixel-input" required />
        </div>

        <div className="mb-3">
          <label>Telepon</label>
          <input name="phone" className="pixel-input" required />
        </div>

        <div className="mb-3">
          <label>Status Bencana</label>
          <select name="status" className="pixel-input" required>
            <option value="">-- Pilih Status --</option>
            <option value="Siaga Darurat">Siaga Darurat</option>
            <option value="Tanggap Darurat">Tanggap Darurat</option>
            <option value="Transisi Darurat">Transisi Darurat</option>
            <option value="Rehabilitasi & Rekonstruksi">
              Rehabilitasi & Rekonstruksi
            </option>
          </select>
        </div>

        <div className="mb-3">
          <label>Deskripsi Bencana</label>
          <textarea
            name="description"
            className="pixel-input"
            required
          ></textarea>
        </div>

        <div className="row-flex">
          <div className="mb-3">
            <label>Latitude</label>
            <input name="lat" className="pixel-input" placeholder="-6.2" />
          </div>

          <div className="mb-3">
            <label>Longitude</label>
            <input name="lng" className="pixel-input" placeholder="106.8" />
          </div>
        </div>

        <button
          type="button"
          onClick={getLocation}
          disabled={loadingLocation}
          className="pixel-btn mb-3"
        >
          {loadingLocation ? "Mengambil lokasi..." : "Ambil Lokasi Otomatis (GPS)"}
        </button>

        <div className="mb-3">
          <label>Foto</label>
          <input
            type="file"
            name="photo"
            className="pixel-input"
            accept="image/*"
          />
        </div>

        <button className="pixel-btn">Kirim</button>
      </form>

      <p className="status-text">{status}</p>
    </div>
  );
}
