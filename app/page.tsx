import Image from "next/image";
import fotoBreno from "../assets/fotobreno-recorte.png";
import logoJudoEducacao from "../assets/judoeducacao.jpeg";
import Reveal from "./reveal";

const whatsapp = "https://wa.me/5581985291020";
const email = "brenoppaiva@gmail.com";

const values = [
  "Respeito",
  "Disciplina",
  "Autocontrole",
  "Cooperação",
  "Autonomia",
  "Inclusão",
];

// Frentes de atuação desenvolvidas dentro da associação.
const fronts = [
  {
    title: "Educação Física",
    description:
      "Desenvolvimento motor, iniciação esportiva e atividades que estimulam o bem-estar, a autonomia e a qualidade de vida.",
  },
  {
    title: "Educação especial e inclusiva",
    description:
      "Práticas adaptadas que valorizam as singularidades de cada pessoa e ampliam as possibilidades de participação.",
  },
  {
    title: "Libras e acessibilidade",
    description:
      "Compromisso com a comunicação acessível em Língua Brasileira de Sinais, porque comunicar também é acolher.",
  },
];

const academicFormations = [
  {
    title: "Licenciatura em Educação Física",
    description:
      "Formação superior voltada à educação, ao movimento humano e às práticas corporais.",
  },
  {
    title: "Pós-graduação em Atendimento Educacional Especializado (AEE)",
    description: "Especialização em Educação Especial e Inclusiva.",
  },
];

const librasLevels = ["Básico I", "Básico II", "Intermediário", "Avançado"];

const workplaces = [
  "Projetos de iniciação ao judô",
  "Escolas e instituições de ensino",
  "Clínicas e espaços de atendimento",
  "Condomínios e academias",
  "Atividades físicas e práticas adaptadas",
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a href="#top" className="brand">
          <Image
            src={logoJudoEducacao}
            alt="Judô Educação"
            className="brand-logo"
            sizes="52px"
            loading="eager"
          />
          <span>Sensei Breno Paiva</span>
        </a>

        <nav className="navigation" aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#judo-educacao">Judô Educação</a>
          <a href="#trajetoria">Trajetória</a>
          <a href="#contato" className="navigation-contact">
            Contato
          </a>
        </nav>
      </header>

      <main>
        {/* APRESENTAÇÃO */}
        <section className="hero" aria-labelledby="titulo-principal">
          <div className="hero-copy">
            <p className="hero-role">
              Professor de judô e profissional de Educação Física
            </p>

            <h1 id="titulo-principal">
              <span>Sensei</span> <span>Breno</span>{" "}
              <span>
                Paiva<b className="period">.</b>
              </span>
            </h1>

            <p className="hero-tagline">
              O judô como caminho para educar, incluir e transformar.
            </p>

            <div className="actions">
              <a className="button button-orange" href="#judo-educacao">
                Conhecer o Judô Educação
              </a>
              <a
                className="button button-outline"
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Falar pelo WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-visual">
            {/* Os dois arcos da logo em torno do sensei. */}
            <svg className="hero-ring" viewBox="0 0 600 600" aria-hidden="true">
              <path
                className="arc arc-orange"
                d="M 290 576 A 276 276 0 0 1 290 24"
                pathLength="1"
              />
              <path
                className="arc arc-white"
                d="M 310 24 A 276 276 0 0 1 310 576"
                pathLength="1"
              />
            </svg>

            <Image
              src={fotoBreno}
              alt="Sensei Breno Paiva de judogi branco e faixa preta, de braços cruzados"
              className="hero-photo"
              sizes="(max-width: 900px) 100vw, 620px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </section>

        <div className="belt">
          <p>Faixa-preta 2º Dan</p>
          <p>Judô Educação</p>
          <p>CREF 017364-G/PE</p>
        </div>

        {/* SOBRE MIM */}
        <section className="about section" id="sobre">
          <div className="about-heading" data-reveal="">
            <h2>
              O tatame é a minha sala de aula<span className="period">.</span>
            </h2>
          </div>

          <div className="about-text" data-reveal="">
            <p className="about-lead">
              Sou professor de judô e responsável pelo Judô Educação. É pelo
              judô que ensino: cada aula é uma oportunidade para aprender sobre
              limites, convivência, perseverança e respeito ao próximo.
            </p>
            <p>
              A Licenciatura em Educação Física sustenta esse trabalho. Na área
              educacional, atuo com diferentes públicos, contextos e
              necessidades, entendendo que o movimento contribui para o
              desenvolvimento físico, social, cognitivo e comportamental.
            </p>
            <p>
              A pós-graduação em Atendimento Educacional Especializado (AEE) e
              a formação em Libras ampliam esse caminho, para que cada pessoa
              participe com autonomia e tenha suas singularidades respeitadas.
            </p>
          </div>
        </section>

        {/* JUDÔ EDUCAÇÃO: a associação contém as frentes de atuação */}
        <section
          className="dojo"
          id="judo-educacao"
          aria-labelledby="titulo-judo-educacao"
        >
          <div className="dojo-mat">
            <div className="association" data-reveal="">
              <Image
                src={logoJudoEducacao}
                alt="Logo do Judô Educação: duas pessoas se cumprimentando dentro de um círculo laranja e azul"
                className="association-logo"
                sizes="(max-width: 900px) 70vw, 380px"
                loading="eager"
              />

              <div className="association-copy">
                <h2 id="titulo-judo-educacao">O que é o Judô Educação?</h2>
                <p>
                  É a associação conduzida pelo Sensei Breno, que faz do judô
                  um instrumento de formação humana. O que se aprende no tatame
                  segue com cada pessoa para fora dele.
                </p>

                <ul className="values" aria-label="Valores trabalhados">
                  {values.map((value) => (
                    <li key={value}>{value}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="fronts" data-reveal="">
              <h3>Frentes de atuação da associação</h3>
              <ul>
                {fronts.map((front) => (
                  <li key={front.title}>
                    <h4>{front.title}</h4>
                    <p>{front.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* TRAJETÓRIA: formação e experiência em blocos separados */}
        <section className="journey section" id="trajetoria">
          <h2 data-reveal="">
            Formação e experiência<span className="period">.</span>
          </h2>

          <div className="formation">
            <h3 data-reveal="">Formação</h3>

            <div className="formation-group" data-reveal="">
              <h4>No judô</h4>
              <div className="rank">
                <h5>Faixa-preta, 2º Dan</h5>
                <p>
                  Graduação que representa a trajetória e a experiência na
                  prática do judô.
                </p>
              </div>
            </div>

            <div className="formation-group" data-reveal="">
              <h4>Acadêmica</h4>
              <ul className="academic">
                {academicFormations.map((item) => (
                  <li key={item.title}>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="formation-group" data-reveal="">
              <h4>Libras</h4>
              <div>
                <h5>Língua Brasileira de Sinais (Libras)</h5>
                <p>
                  Cursos concluídos no CAS-PE, com busca contínua por
                  aperfeiçoamento.
                </p>
                <ol className="levels" aria-label="Níveis concluídos">
                  {librasLevels.map((level) => (
                    <li key={level}>{level}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="experience" data-reveal="">
            <div>
              <h3>Experiência profissional</h3>

              <p className="years">
                <strong>10+</strong>
                <span>anos de atuação na área educacional</span>
              </p>
            </div>

            <div>
              <p className="workplaces-intro">
                Uma trajetória construída pelo judô, respeitando as
                particularidades e potencialidades de cada pessoa.
              </p>

              <ul className="workplaces">
                {workplaces.map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section className="contact section" id="contato">
          <h2 data-reveal="">Vamos conversar sobre judô?</h2>

          <div data-reveal="">
            <p>
              Fale com o Sensei Breno sobre aulas, educação, inclusão e
              oportunidades de colaboração.
            </p>

            <div className="actions">
              <a
                className="button button-blue"
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Conversar pelo WhatsApp
              </a>
              <a className="contact-email" href={`mailto:${email}`}>
                {email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="belt site-footer">
        <p>Sensei Breno Paiva</p>
        <p>Judô Educação</p>
        <a href="#top">Voltar ao início</a>
      </footer>

      <Reveal />
    </>
  );
}
