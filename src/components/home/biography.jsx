import "../../styles/home.css";
import image from "/images/IMG_8088.webp";

export function Biography() {
  return (
    <section className="biography" id="about">
      <span className="biography-hdr">Biography</span>

      <div className="biography-txt">
        <div>
          Riley Green was born and raised in the American South, shaped by a
          culture where hard work, respect, and storytelling were everyday
          currency. His early life was steeped in tradition—family influence,
          outdoor living, sports, and music passed down through generations.
        </div>

        <div className="biography-txt-img">
          <img src={image} />
        </div>

        <div>
          <span>From an early age, Riley was surrounded by:</span>
          <ul>
            <li>Country and Southern rock music</li>
            <li>Family stories and local legends</li>
            <li>A deep respect for history and roots</li>
            <li>Athletics, discipline, and teamwork</li>
            <li>
              The rhythms of rural lifeAthletics, discipline, and teamwork
            </li>
          </ul>
        </div>
        <div>
          Before music became his full-time path, Riley understood structure,
          commitment, and perseverance. Those foundations would later define his
          songwriting voice—grounded, observant, and emotionally honest. <br />{" "}
          <br />
          He didn’t grow up chasing fame. He grew up collecting stories. <br />
          And those stories would eventually find their way into song.
        </div>
      </div>
    </section>
  );
}
