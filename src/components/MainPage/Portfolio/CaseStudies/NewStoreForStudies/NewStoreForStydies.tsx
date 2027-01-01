import style from "./newStoreForStydies.module.scss";
import { useParams } from "react-router-dom";
import { caseStudiesDetails } from "../caseStudiesData";

const NewStoreForStydies = () => {
  const { id } = useParams();
  const caseItem = caseStudiesDetails.find((i) => i.id === Number(id));

  if (!caseItem) {
    return (
      <main className={style.casePage}>
        <div className={`container ${style.casePage__notFound}`}>
          <p>Case study not found</p>
        </div>
      </main>
    );
  }
  return (
    <main className={style.casePage}>
      <div className={`container ${style.casePage__container}`}>
        <section className={style.casePage__hero}>
          <div className={style.casePage__heroText}>
            <p className={style.casePage__eyebrow}>
              Case study / {caseItem.industry}
            </p>
            <h1 className={style.casePage__title}>{caseItem.client}</h1>
            <p className={style.casePage__summary}>{caseItem.heroSummary}</p>
            <span className={style.casePage__status}>{caseItem.status}</span>
          </div>
          <img
            className={style.casePage__heroImage}
            src={caseItem.gallery[0]?.image}
            alt={caseItem.gallery[0]?.caption || `${caseItem.client} project`}
          />
        </section>

        <section
          className={style.casePage__overview}
          aria-label="Project overview"
        >
          {[
            { label: "Location", value: caseItem.location },
            { label: "Duration", value: caseItem.duration },
            { label: "Year", value: String(caseItem.year) },
            { label: "Team size", value: `${caseItem.teamSize} specialists` },
            { label: "Role", value: caseItem.role },
          ].map((item) => (
            <div className={style.casePage__overviewItem} key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section
          className={style.casePage__metrics}
          aria-label="Project results"
        >
          {caseItem.metrics.map((metric) => (
            <article className={style.casePage__metric} key={metric.label}>
              <strong>{metric.value}</strong>
              <h2>{metric.label}</h2>
              <p>{metric.delta}</p>
            </article>
          ))}
        </section>

        <section className={style.casePage__story}>
          <article className={style.casePage__textCard}>
            <span className={style.casePage__eyebrow}>01 / The challenge</span>
            <h2>Where it started</h2>
            <p>{caseItem.challenge}</p>
          </article>
          <article className={style.casePage__textCard}>
            <span className={style.casePage__eyebrow}>02 / The solution</span>
            <h2>What we built</h2>
            <p>{caseItem.solution}</p>
          </article>
        </section>

        <section className={style.casePage__architecture}>
          <div className={style.casePage__sectionHeading}>
            <span className={style.casePage__eyebrow}>03 / Under the hood</span>
            <h2>Solution architecture</h2>
          </div>
          <p className={style.casePage__architectureIntro}>
            {caseItem.architecture.overview}
          </p>
          <div className={style.casePage__architectureGrid}>
            <article className={style.casePage__architectureItem}>
              <span>01</span>
              <h3>Ingestion</h3>
              <p>{caseItem.architecture.ingestion}</p>
            </article>
            <article className={style.casePage__architectureItem}>
              <span>02</span>
              <h3>Training</h3>
              <p>{caseItem.architecture.training}</p>
            </article>
            <article className={style.casePage__architectureItem}>
              <span>03</span>
              <h3>Serving</h3>
              <p>{caseItem.architecture.serving}</p>
            </article>
            <article className={style.casePage__architectureItem}>
              <span>04</span>
              <h3>Monitoring</h3>
              <p>{caseItem.architecture.monitoring}</p>
            </article>
          </div>
        </section>

        <section className={style.casePage__details}>
          <article className={style.casePage__detailCard}>
            <span className={style.casePage__eyebrow}>Technology</span>
            <h2>Built with</h2>
            <ul className={style.casePage__techList}>
              {caseItem.techStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </article>
          <article className={style.casePage__detailCard}>
            <span className={style.casePage__eyebrow}>What we delivered</span>
            <h2>Project deliverables</h2>
            <ul className={style.casePage__deliverables}>
              {caseItem.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className={style.casePage__gallery}>
          <div className={style.casePage__sectionHeading}>
            <span className={style.casePage__eyebrow}>A closer look</span>
            <h2>Project highlights</h2>
          </div>
          <div className={style.casePage__galleryGrid}>
            {caseItem.gallery.map((item) => (
              <figure
                className={style.casePage__galleryItem}
                key={item.caption}
              >
                <img src={item.image} alt={item.caption} />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <figure className={style.casePage__testimonial}>
          <span aria-hidden="true">“</span>
          <blockquote>{caseItem.testimonial.quote}</blockquote>
          <figcaption>
            <strong>{caseItem.testimonial.author}</strong>
            <small>{caseItem.testimonial.position}</small>
          </figcaption>
        </figure>
      </div>
    </main>
  );
};

export default NewStoreForStydies;
