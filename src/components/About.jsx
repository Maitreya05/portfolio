import { about } from "../data";

export default function About() {
  return (
    <section id="about">
      <h2>About Me</h2>

      <p style={{ maxWidth: "700px", margin: "auto", textAlign: "center" }}>
        {about.text}
      </p>
    </section>
  );
}