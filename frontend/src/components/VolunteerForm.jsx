import React from "react";

export default function VolunteerForm() {
  const [msg, setMsg] = React.useState("");

  const handle = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    setMsg("Mengirim...");

    try {
      const res = await fetch(
        "http://localhost/aidconnect_project/api/volunteer.php",
        {
          method: "POST",
          body: fd,
        }
      );
      const j = await res.json();
      if (j.success) setMsg("Terdaftar! ID: " + j.id);
      else setMsg("Gagal: " + (j.error || "unknown"));
    } catch (err) {
      setMsg("Error: " + err.message);
    }
  };

  return (
    <div className="pixel-wrap">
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
      `}</style>

      <h3>Daftar Relawan</h3>

      <form onSubmit={handle}>
        <div className="mb-3">
          <label>Nama</label>
          <input name="name" className="pixel-input" required />
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input type="email" name="email" className="pixel-input" required />
        </div>

        <div className="mb-3">
          <label>Telepon</label>
          <input name="phone" className="pixel-input" required />
        </div>

        <div className="mb-3">
          <label>Tempat Tinggal / Alamat</label>
          <input name="address" className="pixel-input" required />
        </div>

        <div className="mb-3">
          <label>Skill / Keahlian</label>
          <input name="skills" className="pixel-input" />
        </div>

        <button className="pixel-btn">Daftar</button>
      </form>

      <p className="status-text">{msg}</p>
    </div>
  );
}
