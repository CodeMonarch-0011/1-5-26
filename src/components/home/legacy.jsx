import "../../styles/home.css";
import image from "/images/IMG_8087.webp";

export function Legacy() {
  return (
    <section className="legacy" id="legacy">
      <span className="legacy-hdr">Cultural Impact & Legacy</span>

      <div className="legacy-main">
        <div className="legacy-main-txt">
          <span></span>

          <div>
            <span>Riley Green’s influence continues to shape:</span>

            <ul>
              <li>The return of traditional storytelling in country music</li>
              <li>A renewed appreciation for understated masculinity</li>
              <li>Music that values place, memory, and identity</li>
              <li>A generation of listeners craving authenticity</li>
              <li>
                The balance between progress and preservation in country culture
              </li>
            </ul>
          </div>

          <span>
            He represents a reminder that evolution doesn’t require erasure.{" "}
            <br /> <br />
            You can move forward <br />
            without forgetting where you came from.
          </span>
        </div>

        <div className="legacy-img">
          <img src={image} />
        </div>
      </div>
    </section>
  );
}
