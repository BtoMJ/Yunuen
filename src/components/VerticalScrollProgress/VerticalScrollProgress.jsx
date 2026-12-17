import { useEffect, useRef, useState } from "react";
import { GiAmpleDress } from "react-icons/gi";

import "./VerticalScrollProgress.css";

const VerticalScrollProgress = () => {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;
      const scrolled = -rect.top;

      let ratio = 0;
      if (totalScrollable <= 0) {
        ratio = (windowHeight - rect.top) / (windowHeight + rect.height);
      } else {
        ratio = scrolled / totalScrollable;
      }

      setProgress(Math.min(Math.max(ratio, 0), 1));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section className="scroll-container" ref={sectionRef}>
      <div className="scroll-bar">
        <div className="general" aria-hidden="true">
          <div className="complete-bar">
            <div
              className="progress"
              style={{
                transform: `scaleY(${progress})`,
              }}
            />

            <div
              className="icon-bar"
              style={{
                top: `${progress * 100}%`,
              }}
            >
              <GiAmpleDress />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VerticalScrollProgress;
