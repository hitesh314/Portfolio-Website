import { useEffect, useRef, useState } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COMPANIES } from "../data/companies";

function LogoBadge({ name, logo }: { name: string; logo: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="what-logo-fallback-empty"
        role="img"
        aria-label={name}
      />
    );
  }

  return (
    <img
      src={logo}
      alt=""
      className="what-logo-img"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

const WhatIDo = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!ScrollTrigger.isTouch) return;
    const container = containerRef.current;
    if (!container) return;
    container.classList.remove("what-noTouch");
    const onClick = () => handleClick(container);
    container.addEventListener("click", onClick);
    return () => {
      container.removeEventListener("click", onClick);
    };
  }, []);
  return (
    <div className="whatIDO" id="whatIDO">
      <div className="what-box what-box--lead">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
        <p className="para what-tagline">
          Drive brand growth, engagement, and results across multiple platforms.
        </p>
      </div>
      <div className="what-box">
        <div className="what-box-in what-box-in--logos-single">
          <div
            className="what-content what-content--logos-only what-noTouch"
            ref={containerRef}
          >
            <div className="what-content-in what-content-in--logos">
              <h2 className="what-brands-heading">
                BR<span className="hat-h2">AND</span>
                <div>
                  I <span className="do-h2">WORKED WITH</span>
                </div>
              </h2>
              <div className="what-brand-logo-spin">
                <div className="what-brand-logo-grid">
                  {COMPANIES.map((c) => (
                    <div
                      key={c.name}
                      className="what-logo-cell"
                      aria-label={c.name}
                    >
                      <LogoBadge name={c.name} logo={c.logo} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
}
