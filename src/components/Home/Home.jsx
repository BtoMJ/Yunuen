import { NavLink, Link, useParams } from "react-router";
import data from "../../data/data";
import envelope from "../../assets/sobre.png";
import ViewLandscape from "../ViewLandscape/ViewLandscape";
import "./Home.css";

function Home() {
  const { fam } = useParams();

  const guest = data.find((item) => item.url === fam);

  if (!guest) {
    return (
      <>
        <div className="no-invitation">
          <img src={envelope} alt="imagen de sobre" />
          <h2>Invitación no encontrada</h2>
          <Link className="return" to="/">
            Volver
          </Link>
        </div>
        <ViewLandscape />
      </>
    );
  }
  return (
    <>
      <section className="home-container centered">
        <div className="badge ">
          <h4>celebremos juntos</h4>
          <div className="logo centered">
            <h2>MIS XV AÑOS</h2>
          </div>
          <h1>Yunuen</h1>
          <h5>30 de enero de 2027</h5>
          <h6>4:30 p.m.</h6>
          <div className="guest centered">
            <h3>Invitado</h3>
            <h2> {guest.name} </h2>
          </div>
          <NavLink className="open-invitation" to={`/invitacion/${guest.url}`}>
            Ver Invitación
          </NavLink>
        </div>
      </section>
      <ViewLandscape />
    </>
  );
}

export default Home;
