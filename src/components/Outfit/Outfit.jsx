import { GiAmpleDress } from "react-icons/gi";
import "./Outfit.css";

function Outfit() {
  return (
    <section className="outfit-container">
      <GiAmpleDress className="dress-code-icon" />
      <h2> Código de vestimenta</h2>
      <h4>Formal </h4>
      <p>El color rosa será solo para la quinceañera.</p>
      <p>Agradeceremos a los invitados evitar este tono en su vestimenta.</p>
      <p>Ven formal, elegante y con mucha buena vibra.</p>
    </section>
  );
}

export default Outfit;
