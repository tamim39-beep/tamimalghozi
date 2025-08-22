import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Layout({ title = "SMP Negeri Lima", children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="School profile website for SMP Negeri Lima, showcasing programs, teachers, and gallery."
        />
        <link rel="icon" href="/logo.svg" />
      </Head>
      <Navbar />
      <main className="container">{children}</main>
      <Footer />
    </>
  );
}
