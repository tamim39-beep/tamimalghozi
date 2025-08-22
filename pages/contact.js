import Layout from "@/components/Layout";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks, ${form.name}! Your message has been sent.`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Layout title="Contact — SMP Negeri Example">
      <section className="section grid-2">
        <div>
          <h1>Contact Us</h1>
          <p>
            Silakan hubungi kami untuk informasi PPDB, kerja sama, atau
            kunjungan sekolah.
          </p>
          <p>
            <strong>Alamat:</strong> Jl. Pendidikan No. 123, Kota
          </p>
          <p>
            <strong>Email:</strong> info@smpnegeri.Lima
          </p>
          <p>
            <strong>Telepon:</strong> (021) 123-4567
          </p>
        </div>
        <form onSubmit={handleSubmit} className="card">
          <label>
            Nama
            <br />
            <input
              name="name"
              required
              value={form.name}
              onChange={update}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: 8,
                border: "1px solid #e5e7eb",
              }}
            />
          </label>
          <br />
          <br />
          <label>
            Email
            <br />
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={update}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: 8,
                border: "1px solid #e5e7eb",
              }}
            />
          </label>
          <br />
          <br />
          <label>
            Pesan
            <br />
            <textarea
              name="message"
              rows="5"
              required
              value={form.message}
              onChange={update}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: 8,
                border: "1px solid #e5e7eb",
              }}
            />
          </label>
          <br />
          <br />
          <button className="btn" type="submit">
            Kirim
          </button>
        </form>
      </section>
    </Layout>
  );
}
