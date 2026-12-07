import portrait from "../assets/Profile_Image.png";

export default function Home() {
  return (
    <div className="editorial-hero">
      <div className="editorial-hero__inner">
        <div className="editorial-hero__copy">
          <h1 id="home-heading">Hi, I’m Jagadish.</h1>
          <p className="editorial-hero__role">
            Python developer and GenAI engineer
          </p>
          <p className="editorial-hero__description">
            I build web apps and write Python tools for work that’s better automated. One of those tools put together more than 300 videos in about 90 minutes.
          </p>
          <div className="editorial-hero__actions">
            <a className="editorial-button editorial-button--primary" href="#projects">See my work</a>
            <a className="editorial-button" href="#contact">Get in touch</a>
          </div>
        </div>
        <div className="editorial-art">
          <img src={portrait} alt="Jagadish G." width={1086} height={1448} fetchPriority="high" />
        </div>
      </div>
    </div>
  );
}
