import { useParams } from "react-router";
import Hero from "../Hero/Hero";
import Music from "../Music/Music";
import Parents from "../Parents/Parents";
import Places from "../Places/Places";
import Outfit from "../Outfit/Outfit";
import Galery from "../Galery/Galery";
import Confirm from "../Confirm/Confirm";
import ViewLandscape from "../ViewLandscape/ViewLandscape";
import data from "../../data/data";
import "./Invitation.css";

function Invitation() {
  const { fam } = useParams();

  console.log("URL", fam);

  const guest = data.find((item) => item.url === fam);
  return (
    <>
      <section className="invitation-container">
        <Hero />
        <Music />
        <Parents />
        <Places />
        <Outfit />
        <Galery />
        <Confirm guest={guest} />
      </section>
      <ViewLandscape />
    </>
  );
}

export default Invitation;
