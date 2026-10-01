import React from "react";
import "./pixel-donation.css"; // ← STYLE PIXEL PASTEL

export default function DonationForm() {
  const [msg, setMsg] = React.useState("");
  const [type, setType] = React.useState("barang");
  const [pay, setPay] = React.useState("");

  const handle = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);

    setMsg("Mengirim...");

    try {
      const res = await fetch("http://localhost/aidconnect_project/api/donation.php", {
        method: "POST",
        body: fd,
      });

      const j = await res.json();
      if (j.success) setMsg("🎉 Terima kasih! ID transaksi: " + j.id);
      else setMsg("Gagal: " + (j.error || "unknown"));
    } catch (err) {
      setMsg("Error: " + err.message);
    }
  };

  return (
    <div className="pixel-card-wrapper">
      <div className="pixel-card">

        <h2 className="pixel-title">Form Donasi</h2>

        <form onSubmit={handle} className="pixel-form">

          <div className="pixel-input">
            <label>Nama Donatur</label>
            <input name="donor_name" required />
          </div>

          <div className="pixel-input">
            <label>Tipe Donasi</label>
            <select
              name="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="barang">Barang</option>
              <option value="uang">Uang (Transfer)</option>
            </select>
          </div>

          {type === "uang" && (
            <div className="pixel-subcard pastel-blue">

              <div className="pixel-input">
                <label>Nominal Donasi (Rp)</label>
                <input
                  type="number"
                  name="amount"
                  placeholder="Contoh: 50000"
                  required
                />
              </div>

              <div className="pixel-input">
                <label>Metode Pembayaran</label>
                <select
                  name="payment_method"
                  value={pay}
                  onChange={(e) => setPay(e.target.value)}
                  required
                >
                  <option value="">-- Pilih Pembayaran --</option>
                  <option value="BCA">Transfer BCA</option>
                  <option value="BRI">Transfer BRI</option>
                  <option value="QRIS">QRIS</option>
                  <option value="PayPal">PayPal</option>
                </select>
              </div>

              {pay === "BCA" && (
                <div className="pixel-info pastel-purple">
                  <b>Bank BCA</b><br />
                  Rek: <b>1234567890</b><br />
                  AN: AidConnect Indonesia
                </div>
              )}

              {pay === "BRI" && (
                <div className="pixel-info pastel-pink">
                  <b>Bank BRI</b><br />
                  Rek: <b>9876543210</b><br />
                  AN: AidConnect Indonesia
                </div>
              )}

              {pay === "QRIS" && (
                <div className="pixel-info pastel-green">
                  <b>QRIS</b><br />
                  <img src="/qris.png" width="160" alt="QRIS" />
                </div>
              )}

              {pay === "PayPal" && (
                <div className="pixel-info pastel-yellow">
                  <b>PayPal</b><br />
                  <a href="https://paypal.me/aidconnect" target="_blank">
                    paypal.me/aidconnect
                  </a>
                </div>
              )}

              <div className="pixel-input">
                <label>Bukti Pembayaran</label>
                <input type="file" name="payment_proof" accept="image/*" required />
              </div>
            </div>
          )}

          <div className="pixel-input">
            <label>Detail Donasi (Opsional)</label>
            <textarea name="details"></textarea>
          </div>

          <button className="pixel-btn">Kirim Donasi 🚀</button>
        </form>

        <p className="pixel-msg">{msg}</p>
      </div>
    </div>
  );
}
