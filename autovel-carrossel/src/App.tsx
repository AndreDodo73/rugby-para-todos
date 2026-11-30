import { useEffect, useRef, useState } from "react";
import { caption } from "./caption";
import { slides } from "./slides";

const labels = [
  "Capa",
  "A regra",
  "Requisitos",
  "Benefícios",
  "Chamada",
];

function readSlide() {
  const value = Number(new URLSearchParams(window.location.search).get("slide"));
  return value >= 1 && value <= slides.length ? value : 0;
}

export function App() {
  const only = readSlide();
  if (only) {
    const Slide = slides[only - 1];
    return (
      <main className="export-root">
        <Slide />
      </main>
    );
  }
  return <Viewer />;
}

function Viewer() {
  const railRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const apply = () => {
      rail.style.setProperty("--fit", String(rail.clientWidth / 1080));
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(rail);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") goTo(index + 1);
      if (event.key === "ArrowLeft") goTo(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const goTo = (target: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const next = (target + slides.length) % slides.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({
      left: next * rail.clientWidth,
      behavior: reduce ? "auto" : "smooth",
    });
    setIndex(next);
  };

  const onScroll = () => {
    const rail = railRef.current;
    if (!rail || rail.clientWidth === 0) return;
    setIndex(Math.round(rail.scrollLeft / rail.clientWidth));
  };

  const copyCaption = async () => {
    await navigator.clipboard.writeText(caption);
    setCopied(true);
  };

  return (
    <main className="viewer">
      <header className="viewer-head">
        <h1>1997 completa 30 anos</h1>
        <p>
          Post em carrossel, 1080×1350, para o Automóvel Clube do Brasil. Gol G2 nacional,
          original e modificado.
        </p>
      </header>
      <div className="stage">
        <div
          className="rail"
          ref={railRef}
          onScroll={onScroll}
          tabIndex={0}
          aria-roledescription="carrossel"
          aria-label="Sequência CVCOL 1997"
        >
          {slides.map((Slide, slideIndex) => (
            <div className="slot" key={labels[slideIndex]}>
              <div className="art-scale">
                <Slide />
              </div>
            </div>
          ))}
        </div>
        <div className="controls">
          <button type="button" className="step" onClick={() => goTo(index - 1)} aria-label="Slide anterior">
            ‹
          </button>
          <div className="dots" role="tablist" aria-label="Slides">
            {labels.map((label, slideIndex) => (
              <button
                key={label}
                type="button"
                aria-label={`${label}, slide ${slideIndex + 1} de ${slides.length}`}
                aria-current={index === slideIndex}
                onClick={() => goTo(slideIndex)}
              >
                {slideIndex + 1}
              </button>
            ))}
          </div>
          <button type="button" className="step" onClick={() => goTo(index + 1)} aria-label="Próximo slide">
            ›
          </button>
        </div>
      </div>
      <section className="caption">
        <header>
          <h2>Legenda</h2>
          <button type="button" className="copy" onClick={copyCaption}>
            {copied ? "Copiada" : "Copiar legenda"}
          </button>
        </header>
        <pre>{caption}</pre>
      </section>
    </main>
  );
}
