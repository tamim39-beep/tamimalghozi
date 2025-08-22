import Layout from "@/components/Layout";

const teachers = [
  { name: "Ibu Sari", subject: "Matematika" },
  { name: "Pak Ahmad", subject: "Bahasa Indonesia" },
  { name: "Ibu Rina", subject: "IPA" },
  { name: "Pak Budi", subject: "IPS" },
  { name: "Ibu Maya", subject: "Bahasa Inggris" },
  { name: "Pak Yoga", subject: "PJOK" },
];

export default function Teachers() {
  return (
    <Layout title="Teachers — SMP Negeri Lima">
      <section className="section">
        <h1>Teachers</h1>
        <div className="cards">
          {teachers.map((t, i) => (
            <div className="card" key={i}>
              <h3>{t.name}</h3>
              <p>{t.subject}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
