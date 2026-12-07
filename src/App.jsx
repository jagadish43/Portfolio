import { useEffect, useState } from "react";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Certificates from "./pages/Certificates";
import Contact from "./pages/Contact";

const sections = [
  ["home", Home],
  ["about", About],
  ["experience", Experience],
  ["projects", Projects],
  ["certificates", Certificates],
  ["contact", Contact],
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    function updateActiveSection() {
      const headerOffset = document.querySelector(".editorial-header").getBoundingClientRect().bottom + 4;
      const current = targets.findLast((target) => target.getBoundingClientRect().top <= headerOffset);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveSection(atBottom ? "contact" : current?.id ?? "home");
    }

    const initialTarget = targets.find((target) => "#" + target.id === window.location.hash);
    initialTarget?.scrollIntoView({ behavior: "instant" });
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <div className="portfolio-shell">
      <Navbar activeSection={activeSection} />
      <main>
        {sections.map((section) => {
          const [id, Section] = section;
          return (
            <section key={id} id={id} aria-labelledby={id + "-heading"}>
              <Section />
            </section>
          );
        })}
      </main>
      <Footer />
    </div>
  );
}
