import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  ArrowDown,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Menu,
  Moon,
  Sun,
  X,
  Mic,
  MapPinned,
  Workflow,
  Plus,
  FlaskConical,
  LayoutGrid,
  List,
} from "lucide-react";
import Lab from "../studio/Lab";
import Try from "../studio/Try";
import Cube from "../studio/Cube";
import { github, projects, type Project } from "../studio/projects";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "../studio/site.css";

const email = "kalaharshal03@gmail.com";
const sections = ["Work", "ML lab", "Experience", "About", "Contact"];
const filters = [
  "All",
  "Live demos",
  ...new Set(projects.map((p) => p.category)),
];
const external = { target: "_blank", rel: "noopener noreferrer" };
function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(
    () => localStorage.getItem("studio") === "dark",
  );
  useEffect(() => {
    document.documentElement.classList.toggle("night", dark);
    localStorage.setItem("studio", dark ? "dark" : "light");
  }, [dark]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <img src="/hk.svg" width="36" height="36" alt="" />
          Harshal Kala
        </a>
        <nav id="nav" className={open ? "shown" : ""}>
          {sections.map((s) => (
            <a
              key={s}
              href={"#" + s.toLowerCase().replace("ml ", "")}
              onClick={() => setOpen(false)}
            >
              {s}
            </a>
          ))}
        </nav>
        <button
          className="icon"
          aria-label={"Switch to " + (dark ? "light" : "dark") + " theme"}
          onClick={() => setDark(!dark)}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <a className="btn secondaryBtn resume" href="/resume.pdf" {...external}>
          Résumé <ArrowUpRight />
        </a>
        <button
          className="icon hamburger"
          aria-label="Navigation menu"
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Links({ project: p }: { project: Project }) {
  return (
    <div className="links">
      {p.demo && (
        <a {...external} href={p.demo} aria-label={p.title + " live demo"}>
          Live demo <ArrowUpRight />
        </a>
      )}
      <a
        {...external}
        href={github + "/" + p.repo}
        aria-label={p.title + " on GitHub"}
      >
        <Github /> GitHub
      </a>
    </div>
  );
}
function Work() {
  const [list, setList] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selection, setSelection] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = projects.filter(
    (p) =>
      filter === "All" ||
      (filter === "Live demos"
        ? p.demo || ["CITY", "Speech-To-Text"].includes(p.repo)
        : p.category === filter),
  );
  useEffect(() => {
    if (selection) dialog.current?.showModal();
  }, [selection]);
  return (
    <section id="work">
      <div className="heading">
        <h2>
          Selected work<sup>{String(projects.length).padStart(2, "0")}</sup>
        </h2>
        <a href={github + "?tab=repositories"} {...external}>
          All repositories <ArrowUpRight />
        </a>
      </div>
      <div className="filters" role="group" aria-label="Filter work">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="views">
        <button
          className="icon"
          aria-pressed={!list}
          aria-label="Grid view"
          onClick={() => setList(false)}
        >
          <LayoutGrid />
        </button>
        <button
          className="icon"
          aria-pressed={list}
          aria-label="List view"
          onClick={() => setList(true)}
        >
          <List />
        </button>
      </div>
      <div className={list ? "cards rows" : "cards"}>
        {visible.map((p) => {
          const Icon =
            p.repo === "CITY"
              ? MapPinned
              : p.repo === "CodeCompass"
                ? Workflow
                : Mic;
          return (
            <article key={p.repo} className={p.demo ? "web" : "compact"}>
              <button
                className={"cover " + p.repo}
                onClick={() => setSelection(p)}
                aria-label={"View " + p.title + " details"}
              >
                {p.demo ? (
                  <img
                    loading="lazy"
                    width="1360"
                    height="880"
                    src={"/work/" + p.repo.toLowerCase() + ".webp"}
                    alt=""
                  />
                ) : (
                  <Icon size={95} strokeWidth={1.25} />
                )}
                <span>
                  <Plus />
                </span>
              </button>
              <h3>
                <button onClick={() => setSelection(p)}>{p.title}</button>
              </h3>
              <p>{p.summary}</p>
              <small>{p.stack.slice(0, 3).join(" · ")}</small>
              <div className="cardActions">
                <Links project={p} />
                <button onClick={() => setSelection(p)}>
                  {p.repo === "CITY"
                    ? "Try workflow"
                    : p.repo === "Speech-To-Text"
                      ? "Try speech"
                      : "Details"}{" "}
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClose={() => setSelection(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {selection && (
          <div className="detail">
            <button
              className="icon"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            <small>{selection.category}</small>
            <h2 id="project-title">{selection.title}</h2>
            <p>{selection.detail}</p>
            <Try repo={selection.repo} />
            <small>{selection.stack.join(" · ")}</small>
            <Links project={selection} />
          </div>
        )}
      </dialog>
    </section>
  );
}
function Contact() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (message) {
      const id = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(id);
    }
  }, [message]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Select the address to copy it.");
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Get in touch<span>.</span>
        </h2>
        <div className="address">
          <a href={"mailto:" + email}>{email}</a>
          <button
            className="icon"
            aria-label="Copy email address"
            onClick={copy}
          >
            {message === "Copied" ? <Check /> : <Copy />}
          </button>
          <span role="status">{message}</span>
        </div>
        <div className="links">
          <a href={github} {...external}>
            <Github /> GitHub
          </a>
          <a href="https://linkedin.com/in/harshal-kala" {...external}>
            <Linkedin /> LinkedIn
          </a>
          <a href="#top">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
export default function Index() {
  return (
    <div className="studio" id="top">
      <Header />
      <main className="wrap">
        <section className="hero">
          <div>
            <small className="location">
              <i />
              Solapur, India
            </small>
            <h1>
              Harshal Kala<span>.</span>
            </h1>
            <h2>Full-stack developer</h2>
            <p>
              I build web and mobile apps with React, Flutter and Python. I also
              turn machine learning notebooks into experiments you can try.
            </p>
            <div className="actions">
              <a className="btn primary" href="#work">
                Explore work <ArrowDown />
              </a>
              <a className="btn secondaryBtn" href="#lab">
                <FlaskConical /> Try ML lab
              </a>
              <a
                className="icon social"
                href={github}
                {...external}
                aria-label="GitHub profile"
              >
                <Github />
              </a>
            </div>
          </div>
          <Cube />
        </section>
        <Work />
        <Lab />
        <section id="experience" className="split">
          <h2>Experience</h2>
          <div>
            {[
              [
                "Softcadd",
                "Full Stack Developer Intern",
                "Dec 2026 – Present",
                "I work on business listings and booking flows, test forms and navigation, and build responsive interfaces with React and Django.",
              ],
              [
                "Bluestock Fintech",
                "Software Development Intern",
                "May – Jun 2025",
                "I built a React dashboard that pulled IPO data from REST APIs and presented it in responsive charts and tables.",
              ],
            ].map(([org, title, date, description]) => (
              <article key={org}>
                <small>{date}</small>
                <h3>{org}</h3>
                <strong>{title}</strong>
                <p>{description}</p>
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
            <small>Walchand Institute of Technology, Solapur · 2023–2027</small>
            <p>
              I’m a final-year student interested in the details that make
              software useful. For CiTY, that meant thinking through both sides
              of a report, from a resident sharing a location to a field worker
              uploading proof of a repair.
            </p>
            <p>
              I work with React, TypeScript and Flutter on the frontend, and
              Node.js, Python, PostgreSQL and MongoDB on the backend.
            </p>
            <a href="/resume.pdf" {...external}>
              <FileText /> View résumé <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>
      <Contact />
    </div>
  );
}
