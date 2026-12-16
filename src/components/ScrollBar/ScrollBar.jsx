import { useState, useEffect } from "react";
import { GiAmpleDress } from "react-icons/gi";
import "./ScrollBar.css";

const ScrollBar = () => {
  const [scrollHeight, setScrollHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const currentScroll = window.scrollY;

      if (totalHeight > 0) {
        // Porcentaje real de toda la página (de 0 a 100)
        const rawPercentage = (currentScroll / totalHeight) * 100;

        if (rawPercentage <= 50) {
          // Antes del 50%, la barra se mantiene en 0
          setScrollHeight(0);
        } else {
          // Del 50% al 100%, lo mapeamos de 0% a 100%
          const adjustedPercentage = ((rawPercentage - 50) / 50) * 140;
          setScrollHeight(adjustedPercentage);
          // Math.min evita que pase de 100% por rebotes de scroll en móviles
          setScrollHeight(Math.min(adjustedPercentage, 100));
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="carril">
      <div
        className="fill-down"
        style={{
          height: `${scrollHeight}% `,
        }}
      />
      <div
        className="icon-down"
        style={{
          top: `${scrollHeight}%`,
        }}
      >
        <GiAmpleDress />
      </div>
    </div>
  );
};

export default ScrollBar;
