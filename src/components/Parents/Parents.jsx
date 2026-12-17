import Countdown from "../Countdown/Countdown";
import { FaRegCalendarAlt } from "react-icons/fa";
import { LuPartyPopper } from "react-icons/lu";
import "./Parents.css";

function Parents() {
  return (
    <section className="parents-container">
      <div className="counter-container">
        <LuPartyPopper className="icon-counter" />
        <h4>Cuenta Regresiva</h4>
        <Countdown />

        <div className="date-container">
          <FaRegCalendarAlt className="icon" />
          <h5>30 de enero de 2027</h5>
        </div>
      </div>

      <h2>Nos Acompañan</h2>
      <p className="blessing">con su bendición</p>

      <div className="parents">
        <h3>Mis Padres</h3>
        <p>Selene Barajas Becerra</p>
        <p>Jafet Miranda Chávez</p>
      </div>

      <div className="parents">
        <h3>Mis Padrinos</h3>
        <p>Georgina del Carmen Chávez Rodriguez</p>
        <p>Juan Manuel Tapia Farfán</p>
      </div>
    </section>
  );
}

export default Parents;
