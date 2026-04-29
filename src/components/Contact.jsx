import { personal } from "../data";

export default function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>

      <p style={{ textAlign: "center" }}>
        Email: {personal.email}
      </p>

      <div style={{ textAlign: "center", marginTop: "10px" }}>
        <a href={personal.github} target="_blank">GitHub</a>
        <a href={personal.linkedin} target="_blank">LinkedIn</a>
      </div>
    </section>
  );
}