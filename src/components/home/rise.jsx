import "../../styles/home.css";
import image from "/images/IMG_8090.webp";

export function Rise() {
  return (
    <section className="rise">
      <span className="rise-hdr">Finding His Voice</span>
      <div className="rise-main">
        <div className="rise-txt">
          Riley Green’s path into music was organic, not manufactured. He began
          writing and performing because it felt natural—because music was
          simply another way to speak truth. <br /> <br />
          His songwriting stood out for one reason above all else: It felt real.
          <br />
          <br />
          <div>
            <span>Rather than leaning on trends, Riley wrote about:</span>

            <ul>
              <li>Small-town life</li>
              <li>Family traditions</li>
              <li>Generational pride</li>
              <li>Change and nostalgia</li>
              <li>Masculinity without exaggeration</li>
              <li>Emotion without overproduction</li>
            </ul>
          </div>
        </div>

        <div className="rise-main-img">
          <img src={image} />
        </div>
      </div>

      <div className="rise-main-extra">
        As he shared his music independently, audiences connected immediately.
        His songs sounded like lived experience, not industry formulas. <br />
        <br />
        Momentum grew quietly, then all at once. <br /> <br />
        Listeners recognized something rare: A modern country artist who
        respected the past without being stuck in it.
      </div>
    </section>
  );
}
