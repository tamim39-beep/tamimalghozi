import Layout from "@/components/Layout";

export default function Programs() {
  return (
    <Layout title="Programs — SMP Negeri Lima">
      <section className="section">
        <h1>Programs</h1>
        <div className="cards">
          <div className="card">
            <h3>Kurikulum Inti</h3>
            <p>Matematika, IPA, Bahasa Indonesia, IPS, PPKn.</p>
          </div>
          <div className="card">
            <h3>Ekstrakurikuler</h3>
            <p>Pramuka, Paskibra, Basket, Futsal, KIR, PMR.</p>
          </div>
          <div className="card">
            <h3>Program Khusus</h3>
            <p>Adiwiyata, Literasi Digital, Bimbingan Olimpiade.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
