import { experience } from "../data";

export default function Experience() {
  return (
    <section>
      <h2>Experience</h2>

      {experience.map((exp, i) => (
        <div key={i} style={{ marginBottom: "30px" }}>
          <h3>{exp.role} - {exp.company}</h3>
          <p style={{ fontSize: "14px", color: "#888" }}>{exp.duration}</p>

          <ul>
            {exp.points.map((p, index) => (
              <li key={index}>{p}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}