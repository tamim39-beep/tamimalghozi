import Layout from "@/components/Layout";
import Link from "next/link";

export default function Home() {
  return (
    <Layout title="SMP Negeri Example — Home">
      <section className="hero">
        <div>
          <h1>
            Welcome to{" "}
            <span style={{ color: "var(--primary)" }}>SMP Negeri Lima</span>
          </h1>
          <p>
            Sekolah menengah pertama yang berfokus pada karakter, literasi, dan
            prestasi. Website ini dibuat dengan Next.js + JavaScript + style.css
            tanpa TypeScript/Tailwind.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <Link href="/about" className="btn">
              Explore School
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Contact
            </Link>
          </div>
          <div className="kpi">
            <div className="pill">Akreditasi A</div>
            <div className="pill">30+ Guru</div>
            <div className="pill">700+ Siswa</div>
            <div className="pill">20 Ekstrakurikuler</div>
          </div>
        </div>
        <div>
          <img src="/hero.jpg" alt="School campus" />
        </div>
      </section>

      <section className="section">
        <h2 style={{ marginTop: 0 }}>Our Programs</h2>
        <div className="cards">
          <div className="card">
            <h3>Kurikulum Merdeka</h3>
            <p>Fokus pada proyek dan kompetensi abad 21.</p>
          </div>
          <div className="card">
            <h3>STEM Club</h3>
            <p>Robotik, sains, dan matematika terapan.</p>
          </div>
          <div className="card">
            <h3>Bahasa & Seni</h3>
            <p>Teater, paduan suara, literasi, dan desain.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
