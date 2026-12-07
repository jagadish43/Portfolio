export default function EditorialSection({ id, title, children }) {
  return (
    <div className="portfolio-section">
      <div className="portfolio-section__inner">
        <div className="portfolio-title">
          <h2 id={id + "-heading"} className="portfolio-heading">{title}</h2>
        </div>
        {children}
      </div>
    </div>
  );
}
