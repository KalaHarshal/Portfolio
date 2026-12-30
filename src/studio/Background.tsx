import { ArrowUpRight, FileText } from "lucide-react";
const roles = [
  {
    company: "Softcadd",
    role: "Full Stack Developer Intern",
    period: "Dec 2026 – Present",
    items: [
      "I work on business listings and customer booking flows in React and Django. I redesigned the How It Works section to show each step of the booking process on desktop and mobile.",
      "I test account navigation, search and enquiry forms, then document the steps to reproduce issues such as repeated page loads and invalid contact details.",
    ],
  },
  {
    company: "EventHood",
    role: "Project Developer",
    period: "Mar – Jun 2026 · Remote",
    items: [
      "I built a vendor booking chatbot in Node.js and Express. Customers could search and confirm bookings on the web or through WhatsApp using Twilio.",
      "The chatbot checked the category, city, budget and event date as customers answered. It remembered earlier choices and cleared inactive sessions after a timeout.",
      "I replaced static JSON listings with REST API calls to check availability and submit confirmed bookings.",
    ],
  },
  {
    company: "Bluestock Fintech",
    role: "Software Development Intern",
    period: "May – Jun 2025 · Remote",
    items: [
      "I built a responsive React dashboard that fetched IPO data from REST APIs and displayed financial information in charts and tables.",
      "I worked with the team to debug layout issues across screen sizes and improve dashboard performance.",
    ],
  },
];
const skills = [
  ["Languages", "C, C++, Python, JavaScript, TypeScript, SQL, HTML, CSS"],
  [
    "Web & mobile",
    "React, Flutter, Node.js, Express, Django, FastAPI, REST APIs, Socket.IO",
  ],
  ["Data storage", "PostgreSQL, MongoDB, MySQL, Firebase, SQLite"],
  ["Data science", "Pandas, NumPy, Matplotlib, Seaborn, scikit-learn"],
  ["Tools", "Git, Docker, Postman, CI/CD"],
];
export default function Background() {
  return (
    <>
      <section id="experience" className="split">
        <div>
          <h2>Experience</h2>
          <a
            className="cvLink"
            href="/resume.pdf"
            download="Harshal_Kala_Resume.pdf"
          >
            <FileText size={17} />
            Download résumé
          </a>
        </div>
        <div className="timeline">
          {roles.map(({ company, period, role, items }) => (
            <article key={company}>
              <small>{period}</small>
              <h3>{company}</h3>
              <strong>{role}</strong>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="split" id="about">
        <div>
          <h2>About me</h2>
          <img
            src="/profile.jpeg"
            width="156"
            height="166"
            loading="lazy"
            alt="Harshal Kala"
          />
        </div>
        <div>
          <h3>Computer Science & Engineering</h3>
          <p>
            I’m a final-year B.Tech student at Walchand Institute of Technology
            in Solapur. I like working on both sides of a product, from the
            screen where a resident reports a pothole to the dashboard where a
            city official assigns the repair.
          </p>
          <small>Aug 2023 – May 2027 · CGPA 9.55</small>
          <details>
            <summary>Earlier education</summary>
            <p>
              Sarosh Junior College · Class 12 · 92% · 2022
              <br />
              Preetisudhaji International School, Rahata · Class 10 · 91% · 2020
            </p>
          </details>
          <h3>Technical skills</h3>
          <dl>
            {skills.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <h3>Certifications</h3>
          <ul className="credentials">
            <li>
              Programming with Generative AI <small>NPTEL · 2025</small>
            </li>
            <li>
              ML Foundation <small>Infosys · 2025</small>
            </li>
            <li>
              Python Foundation <small>Infosys · 2024</small>
            </li>
          </ul>
          <a
            className="cvLink"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View résumé <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}
