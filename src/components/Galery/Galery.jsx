import { useState, useEffect } from "react";
import { FaCameraRetro } from "react-icons/fa";
import image1 from "../../assets/yunuen/imagen-1.jpeg";
import image2 from "../../assets/yunuen/imagen-2.jpeg";
import image3 from "../../assets/yunuen/imagen-3.jpeg";
import image4 from "../../assets/yunuen/imagen-4.jpeg";
// import image5 from "../../assets/yunuen/imagen-5.jpeg";
import "./Galery.css";

const images = [
  { id: 1, url: image1, alt: "Copa plateada" },
  { id: 2, url: image2, alt: "Mariposa azul" },
  { id: 3, url: image3, alt: "Espejo y flor" },
  { id: 4, url: image4, alt: "Libro con flores" },
  // { id: 5, url: image5, alt: "Cojín con moño" },
];

function Galery() {
  const [indiceSeleccionado, setIndiceSeleccionado] = useState(null);

  useEffect(() => {
    const manejarTecla = (e) => {
      if (e.key === "Escape") setIndiceSeleccionado(null);
    };
    window.addEventListener("keydown", manejarTecla);
    return () => window.removeEventListener("keydown", manejarTecla);
  }, []);

  const fotoActual =
    indiceSeleccionado !== null ? images[indiceSeleccionado] : null;

  return (
    <>
      <section className="galery-container">
        <FaCameraRetro className="galery-icon" />
        <h2>Mis Fotos</h2>
        <div className="masonry-container">
          {images.map((img, index) => (
            <div
              key={img.id}
              className="masonry-item"
              onClick={() => setIndiceSeleccionado(index)}
            >
              <img src={img.url} alt={img.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {fotoActual && (
        <div
          className="modal-overlay"
          onClick={() => setIndiceSeleccionado(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()} // Evita cerrar si se hace clic en la imagen
          >
            <button
              className="modal-close"
              onClick={() => setIndiceSeleccionado(null)}
              aria-label="Cerrar modal"
            >
              ✕
            </button>

            <img src={fotoActual.url} alt={fotoActual.alt} />

            <p className="modal-counter">
              Foto {indiceSeleccionado + 1} de {images.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default Galery;
