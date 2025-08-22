import Link from "next/link";
import { useRouter } from "next/router";

export default function Navbar() {
  const router = useRouter();
  const isActive = (path) => (router.pathname === path ? "active" : "");

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <div className="brand">
          <img src="/logo.svg" alt="School Logo" width={36} height={36} />
          <span>SMP Negeri Lima</span>
        </div>
        <div className="nav-links">
          <Link href="/" className={isActive("/")}>
            Home
          </Link>
          <Link href="/about" className={isActive("/about")}>
            About
          </Link>
          <Link href="/programs" className={isActive("/programs")}>
            Programs
          </Link>
          <Link href="/teachers" className={isActive("/teachers")}>
            Teachers
          </Link>
          <Link href="/gallery" className={isActive("/gallery")}>
            Gallery
          </Link>
          <Link href="/contact" className={isActive("/contact")}>
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
