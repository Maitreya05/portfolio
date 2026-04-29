import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      width: "100%",
      padding: "15px",
      textAlign: "center",
      transition: "0.3s",
      background: scrolled ? "rgba(15,15,15,0.9)" : "transparent",
      backdropFilter: scrolled ? "blur(10px)" : "none",
      borderBottom: scrolled ? "1px solid #222" : "none",
      zIndex: 1000
    }}>
      <a href="#" style={{ margin: "0 15px" }}>Home</a>
      <a href="#projects" style={{ margin: "0 15px" }}>Projects</a>
      <a href="#contact" style={{ margin: "0 15px" }}>Contact</a>
    </nav>
  );
}