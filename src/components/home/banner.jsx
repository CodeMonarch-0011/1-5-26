import "../../styles/home.css";
import image from "/images/IMG_8089.webp";
// import { ContactContextFunction } from "../../context/contact.jsx";

export function Banner() {
  // const { openContactPopup } = ContactContextFunction();

  return (
    <section className="banner" id="home">
      <div className="banner-main">
        <div className="banner-main-text">
          <span>Welcome to the World of </span>
          <span className="banner-main-text-content">Riley Green</span>
        </div>

        <div className="banner-img">
          <img src={image} />
        </div>
        <div className="banner-main-cnt">
          <span>Introduction</span>
          <span>
            Riley Green is a country music artist, songwriter, and modern
            Southern storyteller whose work bridges tradition and truth.
          </span>
          <span>
            Rooted in small-town values and driven by creative authenticity,
            Riley represents a generation of artists bringing honesty back to
            mainstream country music. <br /> <br />
            His presence feels familiar yet fresh. Grounded yet ambitious.
            Unpolished in the best possible way. <br /> <br />
            Riley stands at the intersection of heritage and evolution—where
            lived experience becomes lyric, and music becomes memory. <br />{" "}
            <br />
            He doesn’t just sing songs. He preserves a way of life.
          </span>
        </div>
      </div>

      <div className="banner-description"></div>

      {/* <button onClick={openContactPopup}>Get in Touch</button> */}
    </section>
  );
}
