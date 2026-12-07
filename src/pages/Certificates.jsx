import { ArrowUpRight } from "lucide-react";
import EditorialSection from "../components/EditorialSection";
import data from "../data/data.json";
import { toPublicPath } from "../utils/publicPath";
import styles from "./Certificates.module.css";

export default function Certificates() {
  return (
    <EditorialSection id="certificates" title="Certificates">
      <ul className={styles.list} role="list">
        {data.certificates.map(({ title, provider, desc, img }) => {
          const imageUrl = toPublicPath(img);

          return (
            <li key={title} className={styles.entry}>
              <div className={styles.details}>
                <div className={styles.heading}>
                  <h3>{title}</h3>
                  <p className={styles.provider}>{provider}</p>
                </div>
                <p className={styles.description}>{desc}</p>
              </div>
              <a className={`portfolio-link ${styles.link}`} href={imageUrl} target="_blank" rel="noreferrer"
                aria-label={`View certificate for ${title}`}>
                View <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </EditorialSection>
  );
}
