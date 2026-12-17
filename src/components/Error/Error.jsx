import floresAbajo from "../../assets/flores-error-abajo.png";
import floresArriba from "../../assets/flores-error-arriba.png";
import ViewLandscape from "../ViewLandscape/ViewLandscape";
import "./Error.css";

function Error() {
  return (
    <>
      <section className="error-container">
        <img
          className="flowers-error-top"
          src={floresArriba}
          alt="flores superiores"
        />
        <h3>MIS XV AÑOS</h3>
        <h2>Yunuen</h2>
        <p>Ingresa desde el enlace correcto a la invitación</p>
        <img
          className="flowers-error-bottom"
          src={floresAbajo}
          alt="flores superiores"
        />
      </section>
      <ViewLandscape />
    </>
  );
}

export default Error;
