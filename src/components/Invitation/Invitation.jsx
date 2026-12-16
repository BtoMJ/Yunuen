import Hero from "../Hero/Hero";
import Music from "../Music/Music";
import Parents from "../Parents/Parents";
import Places from "../Places/Places";
import Outfit from "../Outfit/Outfit";
import Galery from "../Galery/Galery";
import "./Invitation.css";
import ViewLandscape from "../ViewLandscape/ViewLandscape";

function Invitation() {
  return (
    <>
      <section className="invitation-container">
        <Hero />
        <Music />
        <Parents />
        <Places />
        <Outfit />
        <Galery />
      </section>
      <ViewLandscape />
    </>
  );
}

export default Invitation;
