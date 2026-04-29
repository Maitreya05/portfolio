import { personal } from "../data";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const roles = ["Full Stack", "MERN", "AI Systems", "Developer"];
  const [index, setIndex] = useState(0);

  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const sectionRef = useRef(null);

  // Role rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // GSAP Animations (FIXED)
  useEffect(() => {
    // Title animation
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // Subtitle animation
    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, delay: 0.4, duration: 1, ease: "power3.out" }
    );

    // Parallax (subtle)
    gsap.to(sectionRef.current, {
      y: 50,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{ textAlign: "center", paddingTop: "140px" }}
    >

      {/* Name */}
      <h1 ref={titleRef} style={{ color: "#fff" }}>
        {personal.name}
      </h1>

      {/* Role animation */}
      <h2 ref={subtitleRef} style={{ color: "#aaa", minHeight: "30px" }}>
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

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        style={{ maxWidth: "600px", margin: "20px auto" }}
      >
        Building scalable web applications and AI-powered systems with focus on real-world problem solving.
      </motion.p>

      {/* Buttons */}
      <div style={{ marginTop: "30px" }}>
        <a
          href={personal.github}
          target="_blank"
          style={{
            padding: "12px 26px",
            borderRadius: "30px",
            background: "#fff",
            color: "#000",
            fontWeight: "500",
            transition: "0.3s"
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