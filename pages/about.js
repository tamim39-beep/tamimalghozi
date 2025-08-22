import Layout from "@/components/Layout";

export default function About() {
  return (
    <Layout title="About — SMP Negeri Lima">
      <section className="section grid-2">
        <div>
          <h1>About Our School</h1>
          <p>
            SMP Negeri Lima berdiri sejak 1998 dengan komitmen pada pembelajaran
            bermakna, lingkungan yang aman, dan budaya berprestasi.
          </p>
          <ul className="list">
            <li>Visi: Berkarakter, Berdaya Saing, Berwawasan Global.</li>
            <li>Misi: Literasi, Kolaborasi, Kreativitas, dan Kepedulian.</li>
            <li>
              Fasilitas: Perpustakaan, Lab Komputer, Lab IPA, Lapangan Olahraga.
            </li>
          </ul>
        </div>
        <div>
          <div className="cards">
            <div className="card">
              <h3>Akreditasi</h3>
              <p>A (BAN-S/M)</p>
            </div>
            <div className="card">
              <h3>Guru</h3>
              <p>30+ pendidik tersertifikasi</p>
            </div>
            <div className="card">
              <h3>Siswa</h3>
              <p>700+ siswa aktif</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
