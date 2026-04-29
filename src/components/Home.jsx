import { personal } from "../data";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const roles = ["Full Stack", "MERN", "AI Systems", "Developer"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" style={{ textAlign: "center", paddingTop: "140px" }}>

      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {personal.name}
      </motion.h1>

      <h2 style={{ color: "#aaa", minHeight: "30px" }}>
        A{" "}
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            style={{ fontWeight: "bold", color: "#fff" }}
          >
            {roles[index]}
          </motion.span>
        </AnimatePresence>{" "}
        Developer
      </h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        style={{ maxWidth: "600px", margin: "20px auto" }}
      >
        Building scalable web applications and AI-powered systems with focus on real-world problem solving.
      </motion.p>

      <div style={{ marginTop: "30px" }}>
        <a
          href={personal.github}
          target="_blank"
          style={{
            padding: "12px 26px",
            borderRadius: "30px",
            background: "#fff",
            color: "#000",
            fontWeight: "500"
          }}
        >
          GitHub
        </a>

        <a
          href="#projects"
          style={{
            padding: "12px 26px",
            borderRadius: "30px",
            border: "1px solid #444",
            marginLeft: "10px"
          }}
        >
          Projects
        </a>
      </div>

    </section>
  );
}