const coursework = [
  { code: "01", title: "Data Structures", domain: "Core CS" },
  { code: "02", title: "Algorithms", domain: "Computation" },
  { code: "03", title: "Database Management Systems", domain: "Data Architecture" },
  { code: "04", title: "Web Technologies", domain: "Full-Stack" },
  { code: "05", title: "Systems Programming", domain: "Low-Level / OS" },
  { code: "06", title: "Network Protocols", domain: "Distributed Systems" },
];

export default function EducationSection() {
  return (
    <section id="education" className="chapter">
      <div className="wrap split">
        <div>
          <h2>Education</h2>
          <p className="label">2023–2027 · B.Tech Honours</p>
          <h3>Computer Science &amp; Engineering</h3>
          <p>College of Engineering, Chengannur</p>
          <p>Kerala, India</p>
        </div>
        <div>
          <h3>Core coursework</h3>
          <ol className="courses">
            {coursework.map(course => (
              <li key={course.code}>
                <span className="label">{course.code}</span>
                <span>{course.title}</span>
                <span className="label">{course.domain}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
