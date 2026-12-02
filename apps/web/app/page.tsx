import Image from "next/image";

function LambdaA() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="brand-a">
      <path d="M50 0 L100 100 L86 100 L50 26 L14 100 L0 100 Z" fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="launch">
      <Image src="/astra-bg.webp" alt="" fill priority sizes="100vw" className="launch-bg" />
      <div className="stars stars-near" aria-hidden="true" />
      <div className="stars stars-far" aria-hidden="true" />
      <div className="orbit" aria-hidden="true"><span className="orbit-sat" /></div>
      <div className="sunrise" aria-hidden="true" />

      <section className="launch-copy">
        <svg className="brand-star" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M50 0 L56 44 L100 50 L56 56 L50 100 L44 56 L0 50 L44 44 Z" fill="currentColor" />
        </svg>
        <h1 className="brand" aria-label="ASTRA">
          <LambdaA />
          <span aria-hidden="true">STR</span>
          <LambdaA />
        </h1>
        <p className="brand-sub">EDUCATION</p>
        <p className="soon">
          <span className="rule" aria-hidden="true" />
          <span className="tagline">
            <span className="tagline-1">Estamos creando</span>
            <span className="tagline-2">la próxima dimensión educativa</span>
          </span>
          <span className="rule rule-r" aria-hidden="true" />
        </p>
      </section>

      <footer className="launch-foot">
        <span className="rule" aria-hidden="true" />
        <a href="https://astra.edu.pe">ASTRA.EDU.PE</a>
        <span className="rule rule-r" aria-hidden="true" />
      </footer>
    </main>
  );
}
