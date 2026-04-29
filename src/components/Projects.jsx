import { projects } from "../data";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );
    });
  }, []);

  return (
    <section id="projects">
      <h2>Projects</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "25px"
      }}>

        {projects.map((p, i) => (
          <motion.div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 15px 40px rgba(0,0,0,0.6)"
            }}
            style={{
              background: "#1a1a1a",
              padding: "24px",
              borderRadius: "18px",
              border: "1px solid #2a2a2a"
            }}
          >

            <img
              src={p.image}
              alt=""
              style={{
                width: "100%",
                borderRadius: "12px",
                marginBottom: "15px"
              }}
            />

            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <p style={{ fontSize: "14px", color: "#888" }}>{p.tech}</p>

            <div style={{ marginTop: "12px" }}>
              {p.github && <a href={p.github} target="_blank">GitHub</a>}
              {p.live && <a href={p.live} target="_blank">Live</a>}
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}