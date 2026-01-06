import "../../styles/home.css";
import image from "/images/IMG_8092.webp";

export function Philosophy() {
  return (
    <section className="philosophy" id="philosophy">
      <span className="philosophy-hdr">Philosophy</span>

      <div className="philosophy-main">
        <div className="philosophy-list">
          {/* <span>
            <em>“Earn your strength. Protect your peace.”</em>
          </span> */}

          <div>
            <span>
              Riley Green’s philosophy is woven quietly through his work:
            </span>
            <ul>
              <li>Tell the truth, even when it’s simple</li>
              <li>Respect where you came from</li>
              <li>Let songs breathe</li>
              <li>Don’t confuse noise with meaning</li>
              <li>Stay grounded as the world gets louder</li>
            </ul>
          </div>

          <span>
            His music reflects a belief that: <br />
            The most powerful stories are the ones that feel familiar.
          </span>
        </div>
        <div className="philosophy-img">
          <img src={image} />
        </div>
      </div>
    </section>
  );
}
