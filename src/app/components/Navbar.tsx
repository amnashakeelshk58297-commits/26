import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#111",
        color: "white",
      }}
    >
      <h2>MyPortfolio 👨‍💻</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link href="/" style={{ color: "white" }}>Home</Link>
        <Link href="/about" style={{ color: "white" }}>About</Link>
        <Link href="/contact" style={{ color: "white" }}>Contact</Link>
      </div>
    </nav>
  );
}