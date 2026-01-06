import "../../styles/home.css";
// import { ContactContextFunction } from "../../context/contact.jsx";
// import image from "/images/img-8.webp";

export function PersonalLife() {
  // const { openContactPopup } = ContactContextFunction();

  return (
    <section className="personal-life" id="personal-life">
      <span className="personal-life-hdr">Personal Life & Interests</span>
      <div className="personal-life-txt">
        <span>
          Away from the spotlight, Riley Green values simplicity and grounding
          routines.
        </span>

        <div className="personal-life-text-mid">
          <div className="personal-life-list">
            <span>His interests include:</span>

            <ul>
              <li>Outdoor living and nature</li>
              <li>Hunting and fishing traditions</li>
              <li>Sports and athletic discipline</li>
              <li>Time spent away from industry noise</li>
              <li>Preserving family and cultural history</li>
              <li>Writing without pressure or deadlines</li>
              <li>Living close to his roots</li>
            </ul>
          </div>

          {/* <div className="personal-life-img">
            <img src={image} />
          </div> */}
        </div>

        <span>
          Riley maintains a private personal life, understanding that some
          things are meant to be lived—not shared. <br /> <br />
          That privacy fuels the honesty in his music.
        </span>

        {/* <button onClick={openContactPopup}>Get in Touch</button> */}
      </div>
    </section>
  );
}
