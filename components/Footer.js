export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            © {new Date().getFullYear()} SMP Negeri Lima. All rights reserved.
          </div>
          <div>
            <a href="mailto:info@smpnegeri.example">info@smpnegeri.Lima</a> ·
            <span style={{ marginLeft: 8 }}>Jl. Pendidikan No. 123, Kota</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
