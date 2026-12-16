import ViewLandscape from "../ViewLandscape/ViewLandscape";
import { TbCrown } from "react-icons/tb";
import "./Hero.css";

function Hero() {
  return (
    <>
      <section className="hero-container">
        <div className="data-yunuen">
          <TbCrown className="icon" />
          <h3>Mis XV años</h3>
          <h2>Yunuen</h2>
          <p>Acompáñame en este día tan especial.</p>
          <h4>SÁBADO</h4>
          <h5>30 de enero de 2027</h5>
          <h6>Quince años de sueños y magia</h6>
        </div>
      </section>
      <ViewLandscape />
    </>
  );
}

export default Hero;
