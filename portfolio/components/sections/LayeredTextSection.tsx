import Image from "next/image";

export default function LayeredTextSection() {
  return (
    <section id="manifesto" className="chapter">
      <div className="wrap split">
        <details className="portrait">
          <summary>
            <Image src="/background.jpeg" alt="Alen Sony" fill sizes="(max-width: 760px) 80vw, 380px" />
            <span className="portrait-toggle">Manifesto</span>
          </summary>
          <div className="motto">
            <span>Creative solutions</span>
            <span>through modern</span>
            <span>technology.</span>
          </div>
        </details>
        <div>
          <h2>About me</h2>
          <p>I’m Alen, a full-stack developer and computer science student in Kerala. I like figuring out what happens when two passengers choose the same seat or network packets arrive out of order.</p>
          <p>I also build tools that run locally. One uses computer vision to blur my desktop when a phone comes into view.</p>
          <a className="label" href="https://github.com/AlenSony/Privacy-Shield">Explore Vision Guard ↗</a>
        </div>
      </div>
    </section>
  );
}
