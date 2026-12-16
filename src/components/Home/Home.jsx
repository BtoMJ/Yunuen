import { NavLink } from "react-router";
// import logo from "../../assets/logo.png";
import "./Home.css";
import ViewLandscape from "../ViewLandscape/ViewLandscape";

function Home() {
  return (
    <>
      <section className="home-container centered">
        <div className="badge ">
          <h4>celebremos juntos</h4>
          <div className="logo centered">
            <h2>MIS XV AÑOS</h2>
            {/* <img src={logo} alt="logo" /> */}
          </div>
          <h1>Yunuen</h1>
          <h5>30 de enero de 2027</h5>
          <h6>4:30 p.m.</h6>
          <div className="guest centered">
            <h3>Invitado</h3>
            <h2>~ Azul Alexia ~</h2>
          </div>
          <NavLink className="open-invitation" to="/invitacion">
            Ver Invitación
          </NavLink>
        </div>
      </section>
      <ViewLandscape />
    </>
  );
}

export default Home;
