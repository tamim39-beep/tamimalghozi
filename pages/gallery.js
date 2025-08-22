import Layout from "@/components/Layout";

export default function Gallery() {
  return (
    <Layout title="Gallery — SMP Negeri Example">
      <section className="section">
        <h1>Gallery kami</h1>
        <div className="gallery">
          <img src="/gallery1.jpg" alt="Gallery 1" />
          <img src="/gallery2.jpg" alt="Gallery 2" />
          <img src="/gallery3.jpg" alt="Gallery 3" />
        </div>
      </section>
    </Layout>
  );
}
