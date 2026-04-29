import { skills } from "../data";

export default function Skills() {
  return (
    <section>
      <h2>Skills</h2>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "10px"
      }}>
        {skills.map((s, i) => (
          <span key={i} style={{
            border: "1px solid #444",
            padding: "8px 12px",
            borderRadius: "20px"
          }}>
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}