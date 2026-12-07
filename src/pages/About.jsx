import EditorialSection from "../components/EditorialSection";
import data from "../data/data.json";

export default function About() {
  const { intro, skills, education } = data.about;

  return (
    <EditorialSection id="about" title="About Me">
      <div className="about-layout">
        <div className="about-background">
          <p className="about-intro">{intro}</p>
          <div className="about-education">
            <h3>Education</h3>
            <ul className="about-list" role="list">
              {education.map(({ qualification, school, period }) => (
                <li key={qualification}>
                  <strong>{qualification}</strong>
                  <p>{school} · {period}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="about-details">
          <h3>Skills</h3>
          <dl className="about-list">
            {skills.map(({ category, items }) => (
              <div key={category}>
                <dt>{category}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </EditorialSection>
  );
}
