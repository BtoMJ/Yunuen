import { FaMapSigns, FaChurch } from "react-icons/fa";
import { HiBuildingLibrary } from "react-icons/hi2";
import VerticalScrollProgress from "../VerticalScrollProgress/VerticalScrollProgress";
import { TbLocation } from "react-icons/tb";
import templo from "../../assets/templo.jpg";
import salon from "../../assets/salon.jpg";
import "./Places.css";

function Places() {
  return (
    <section className="places-container">
      <FaMapSigns className="icon" />
      <h3>Recorrido del día</h3>

      <div className="scroll-items">
        <div className="scroll-bar">
          <VerticalScrollProgress />
        </div>

        <div className="scroll-places">
          <div className="place">
            <img src={templo} alt="templo" />
            <h2>
              <FaChurch className="icon-place" />
              Ceremonia <span>4:30 p.m.</span>
            </h2>
            <h3>Templo de Los Dominicos</h3>
            <h4>
              Calle Domingo Velázquez, <br />
              El Paraiso
            </h4>
            <a
              className="link-places"
              href="https://maps.google.com/?q=Templo+de+Los+Dominicos"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TbLocation className="icon-place-link" /> Como llegar
            </a>
          </div>

          <div className="place">
            <img src={salon} alt="Salón Chicago" />
            <h2>
              <HiBuildingLibrary className="icon-place" />
              Recepción <span>6:00 p.m.</span>
            </h2>
            <h3>Salón Chicago</h3>
            <h4>Blvd. Aquiles Serdán #1151, Col. Sta. María </h4>
            <a
              className="link-places"
              href="https://maps.app.goo.gl/8UauniXX1TvVQ8ey7"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TbLocation className="icon-place-link" /> Como llegar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Places;
