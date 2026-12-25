import style from "./careerDetalisPage.module.scss";
import { Link } from "react-router-dom";
import { openPosition } from "../PositionsFilter/openPosition";
import { useParams } from "react-router-dom";
import svg from "./images/svgForText.svg";

import { useRef } from "react";

import { ApplyNow } from "./ApplyNow/ApplyNow.tsx";

export const CareerDetalisPage = () => {
  const { id } = useParams();
  const job = openPosition.find((el) => el.id === id);

  const formRef = useRef<HTMLFormElement>(null);

  // for Similar Positions

  const sameCategory = [...openPosition].filter(
    (i) => String(i.id) !== String(job?.id) && i.jobType === job?.jobType,
  );
  const others = [...openPosition].filter(
    (i) => String(i.id) !== String(job?.id) && i.jobType !== job?.jobType,
  );
  const similarJobs = [...sameCategory, ...others].slice(0, 4);

  return (
    <section className={style.detalisPage}>
      <div className={style.detalisPage__hero}>
        <h2 className={style.detalisPage__h2}>{job?.title}</h2>
        <button
          className={style.detalisPage__btn}
          onClick={() =>
            formRef.current?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Apply Now
        </button>
      </div>

      <div className={style.detalisPage__main_conatiner}>
        <div className={style.detalisPage__vacancies}>
          <div>
            <h3>ABOUT THIS POSITION</h3>
            {job?.details.about.map((text, id) => (
              <div key={id} className={style.detalisPage__vacancies__text}>
                <p>{text}</p>
              </div>
            ))}
          </div>

          <div>
            <h3>RESPONSIBILTIES</h3>
            {job?.details.responsibilities.map((text, id) => (
              <div
                key={id}
                className={style.detalisPage__vacancies__text_style}
              >
                <img src={svg} alt="svg" />
                <p>{text}</p>
              </div>
            ))}
          </div>

          <div>
            <h3>REQUIREMENTS</h3>
            {job?.details.requirements.map((text, id) => (
              <div
                key={id}
                className={style.detalisPage__vacancies__text_style}
              >
                <img src={svg} alt="svg" />
                <p>{text}</p>
              </div>
            ))}
          </div>

          <div>
            <h3>BENEFITS</h3>
            {job?.details.benefits.map((text, id) => (
              <div key={id} className={style.detalisPage__vacancies__text}>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={style.detalisPage__this_vacance_card}>
          <h4 className={style.detalisPage__this_vacance_card__title}>
            {job?.title}
          </h4>

          <div className={style.detalisPage__this_vacance_card__info_box}>
            <span className={style.detalisPage__this_vacance_card__info}>
              Salary
              <svg
                width="4"
                height="4"
                viewBox="0 0 4 4"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="2" cy="2" r="2" fill="#0A84FF" />
              </svg>
              <b>{job?.salary}</b>
            </span>

            <span className={style.detalisPage__this_vacance_card__info}>
              Experience
              <svg
                width="4"
                height="4"
                viewBox="0 0 4 4"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="2" cy="2" r="2" fill="#0A84FF" />
              </svg>
              <b>{job?.experience}</b>
            </span>

            <span className={style.detalisPage__this_vacance_card__info}>
              Deadline
              <svg
                width="4"
                height="4"
                viewBox="0 0 4 4"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="2" cy="2" r="2" fill="#0A84FF" />
              </svg>
              <b>{job?.deadline}</b>
            </span>
          </div>

          <div>
            <h5 className={style.detalisPage__this_vacance_card__skills}>
              SKILLS
            </h5>

            <span className={style.detalisPage__this_vacance_card__text}>
              {job?.skillsSummary}
            </span>
          </div>

          <button
            className={style.detalisPage__this_vacance_card__btn}
            onClick={() =>
              formRef.current?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Apply Now
          </button>
        </div>
      </div>

      {job && <ApplyNow formRef={formRef} />}

      <h3 className={style.detalisPage__title_similar}>Similar Positions</h3>
      <div className={style.detalisPage__cards}>
        {similarJobs.map((ell) => (
          <div key={ell.id} className={style.detalisPage__cards__card}>
            <div className={style.detalisPage__cards__card_title_box}>
              <div className={style.detalisPage__cards__card_svg_cont}>
                <img
                  className={style.detalisPage__cards__card_svg}
                  src={ell.icon}
                  alt={ell.title}
                />
              </div>

              <h4 className={style.detalisPage__cards__card_title}>
                {ell.title}
              </h4>
            </div>

            <div>
              <div className={style.detalisPage__cards__card_salary_box}>
                <span>
                  Salary
                  <svg
                    width="4"
                    height="4"
                    viewBox="0 0 4 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="2" cy="2" r="2" fill="#0A84FF" />
                  </svg>
                  <b>{ell.salary}</b>
                </span>
              </div>

              <div className={style.detalisPage__cards__card_data_box}>
                <span>
                  Experience
                  <svg
                    width="4"
                    height="4"
                    viewBox="0 0 4 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="2" cy="2" r="2" fill="#0A84FF" />
                  </svg>
                  <b>{ell.experience}</b>
                </span>
                <span>
                  Deadline
                  <svg
                    width="4"
                    height="4"
                    viewBox="0 0 4 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="2" cy="2" r="2" fill="#0A84FF" />
                  </svg>
                  <b>{ell.deadline}</b>
                </span>
              </div>
            </div>

            <div>
              <h6 className={style.detalisPage__cards__card_title_skill}>
                SKILLS
              </h6>

              <p className={style.detalisPage__cards__card_summary}>
                {ell.skillsSummary}
              </p>
            </div>

            <Link
              to={`/CareerDetalisPage/${ell.id}`}
              className={style.detalisPage__cards__card_btn}
            >
              Apply Now
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};
