import { activities } from "../data";

export default function Activities() {
  return (
    <section>
      <h2>Activities</h2>

      <ul style={{ maxWidth: "600px", margin: "auto" }}>
        {activities.map((a, i) => (
          <li key={i} style={{ marginBottom: "10px" }}>
            {a}
          </li>
        ))}
      </ul>
    </section>
  );
}