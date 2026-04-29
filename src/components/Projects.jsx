import { projects } from "../data";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects">

      <h2>Projects</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px"
      }}>

        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
            }}
            transition={{ duration: 0.3 }}
            style={{
              background: "#1a1a1a",
              padding: "24px",
              borderRadius: "16px",
              border: "1px solid #2a2a2a"
            }}
          >

            <img
              src={p.image}
              alt=""
              style={{
                width: "100%",
                borderRadius: "10px",
                marginBottom: "15px"
              }}
            />

            <h3>{p.title}</h3>
            <p>{p.desc}</p>

            <p style={{ fontSize: "14px", color: "#888" }}>
              {p.tech}
            </p>

            <div style={{ marginTop: "10px" }}>
              {p.github && <a href={p.github} target="_blank">GitHub</a>}
              {" "}
              {p.live && <a href={p.live} target="_blank">Live</a>}
            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}