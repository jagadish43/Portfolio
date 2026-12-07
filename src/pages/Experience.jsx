import { Briefcase } from "lucide-react";
import EditorialSection from "../components/EditorialSection";
import data from "../data/data.json";

export default function Experience() {
  return (
    <EditorialSection id="experience" title="Experience">
      <ol className="experience-list">
        {data.experience.map(({ title, company, period, points }) => (
          <li key={company + title + period} className="experience-entry">
            <div className="experience-entry__meta">
              <Briefcase aria-hidden="true" size={24} strokeWidth={1.5} />
              <p>{period}</p>
            </div>
            <div>
              <h3>{title}</h3>
              <p className="portfolio-accent">{company}</p>
              <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </EditorialSection>
  );
}
