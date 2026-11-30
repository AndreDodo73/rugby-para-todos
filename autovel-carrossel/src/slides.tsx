function Header({
  index,
  tone,
}: {
  index: number;
  tone: "light" | "dark";
}) {
  return (
    <header className={`mast ${tone}`}>
      <div className="brand">
        <img src="/brand/monogram.png" alt="" />
        <div>
          <strong>Automóvel Clube do Brasil</strong>
          <span>Fundado em 1907</span>
        </div>
      </div>
      <p className="counter">
        <span>CVCOL</span>
        <i />
        <b>{String(index).padStart(2, "0")}</b>
        <em>/ 05</em>
      </p>
    </header>
  );
}

function Stripes() {
  return (
    <div className="stripes" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

export function SlideCover() {
  return (
    <article className="art cover" aria-label="Capa. 1997 a 2027, 30 anos. Seu veículo pode virar placa preta.">
      <Header index={1} tone="light" />
      <Stripes />
      <p className="bridge">
        <span>1997</span>
        <i />
        <span>2027</span>
      </p>
      <h1>
        <span className="years">30</span>
        <span className="anos">anos.</span>
      </h1>
      <figure className="hero-car">
        <img src="/photos/gol-original.jpg" alt="Volkswagen Gol G2 1997 original, dois volumes, vermelho." />
      </figure>
      <footer className="cover-foot">
        <p>
          Seu veículo pode virar
          <em>placa preta.</em>
        </p>
        <p className="spec">
          <span>Original</span>
          Volkswagen Gol G2
          <strong>1997</strong>
        </p>
      </footer>
    </article>
  );
}

export function SlideRule() {
  return (
    <article className="art rule" aria-label="A regra. A partir de 2027, os modelos 1997 entram para a história.">
      <Header index={2} tone="dark" />
      <div className="rule-copy">
        <p>A partir de 2027, os modelos</p>
        <h1>1997</h1>
        <p className="script">entram para a história</p>
      </div>
      <figure className="rule-car">
        <img src="/photos/gol-original.jpg" alt="" />
      </figure>
      <footer>
        <p>
          A Resolução CONTRAN nº 957/2022 permite certificar como veículo de coleção quem tem{" "}
          <strong>mais de 30 anos de fabricação.</strong>
        </p>
      </footer>
    </article>
  );
}

export function SlideNeed() {
  return (
    <article className="art need" aria-label="Requisitos para o CVCOL original e modificado.">
      <Header index={3} tone="light" />
      <h1>
        O que é <em>preciso</em>
      </h1>
      <ul className="checks">
        <li>Mais de 30 anos de fabricação</li>
        <li>Bom estado de conservação e condições seguras de circulação</li>
      </ul>
      <div className="split">
        <section className="path original">
          <p className="path-kicker">Original</p>
          <p>Mínimo de 80 de 100 pontos na vistoria presencial.</p>
          <figure>
            <img src="/photos/gol-original.jpg" alt="Gol G2 1997 em condição original." />
          </figure>
        </section>
        <section className="path modified">
          <p className="path-kicker">Modificado</p>
          <p>Certificado de Segurança Veicular (CSV) emitido por instituição licenciada pelo DETRAN.</p>
          <figure>
            <img src="/photos/gol-modificado.jpg" alt="Gol G2 1997 modificado, rebaixado e com rodas escuras." />
          </figure>
        </section>
      </div>
      <p className="plate-note">
        Original segue para a placa preta. Modificado é certificado com placa branca.
      </p>
    </article>
  );
}

const reasons = [
  ["01", "Valorização", "do veículo"],
  ["02", "Isenção de", "inspeção veicular"],
  ["03", "Tratamento especial", "em caso de sinistro"],
  ["04", "Classificação", "Bronze, Prata, Ouro ou Platina pela pontuação"],
];

export function SlideWhy() {
  return (
    <article className="art why" aria-label="Por que certificar.">
      <Header index={4} tone="dark" />
      <h1>
        <em>
          Por <span>que</span>
        </em>
        certificar
      </h1>
      <ol>
        {reasons.map(([index, title, detail]) => (
          <li key={index}>
            <span>{index}</span>
            <p>
              <strong>{title}</strong>
              {detail}
            </p>
          </li>
        ))}
      </ol>
    </article>
  );
}

export function SlideClose() {
  return (
    <article className="art close" aria-label="Tem um 1997 na garagem? Garanta o CVCOL.">
      <Header index={5} tone="light" />
      <Stripes />
      <h1>
        <em>Tem um</em>
        <span>1997</span>
        <em className="ask">na garagem?</em>
      </h1>
      <div className="pair">
        <figure>
          <img src="/photos/gol-original.jpg" alt="Gol G2 1997 original." />
          <figcaption>Original</figcaption>
        </figure>
        <figure>
          <img src="/photos/gol-modificado.jpg" alt="Gol G2 1997 modificado." />
          <figcaption>Modificado</figcaption>
        </figure>
      </div>
      <footer>
        <p>Prepare a documentação e garanta seu Certificado de Veículo de Coleção</p>
        <strong>CVCOL.</strong>
        <p className="sign">@automovelclubedobrasil</p>
      </footer>
    </article>
  );
}

export const slides = [SlideCover, SlideRule, SlideNeed, SlideWhy, SlideClose];
