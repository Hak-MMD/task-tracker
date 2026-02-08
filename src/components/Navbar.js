import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#222",
        color: "white",
      }}
    >
      <span style={{ fontWeight: "bold" }}>Task Tracker Lite</span>

      {/* Use Link components for client-side navigation between pages */}
      <div style={{ display: "flex", gap: "15px" }}>
        <Link href="/">Home</Link>
        <Link href="/tasks">Tasks</Link>
        <Link href="/about">About</Link>
      </div>
    </nav>
  );
}
