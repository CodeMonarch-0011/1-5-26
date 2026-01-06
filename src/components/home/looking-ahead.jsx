import "../../styles/home.css";
import { ContactContextFunction } from "../../context/contact.jsx";

export function LookingAhead() {
  const { openContactPopup } = ContactContextFunction();

  return (
    <section className="looking-ahead">
      <span className="looking-ahead-hdr">Looking Ahead</span>

      <div>
        <span>Riley Green’s future continues to unfold with intention.</span>

        <span>What lies ahead includes:</span>

        <ul>
          <li>New music rooted in lived experience</li>
          <li>Continued touring and fan connection</li>
          <li>Deeper songwriting exploration</li>
          <li>Long-term cultural presence within country music</li>
          <li>Preservation of storytelling traditions</li>
          <li>Artistic growth without compromise</li>
        </ul>

        <span></span>
      </div>

      <div className="looking-ahead-txt">
        His next chapter isn’t about chasing relevance. <br /> <br />
        It’s about staying true— <br />
        and letting the work speak.
      </div>
      <button onClick={openContactPopup}>Get in Touch</button>
    </section>
  );
}
