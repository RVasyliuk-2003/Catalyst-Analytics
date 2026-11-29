import style from "./positionsFilter.module.scss";
import { openPosition } from "./openPosition";

import search from "./../../../../assets/images/search.svg";

const PositionsFilter = () => {
  const departments = [...new Set(openPosition.map((i) => i.department))];
  const experience = [...new Set(openPosition.map((i) => i.experience))];
  const jobType = [...new Set(openPosition.map((i) => i.jobType))];
  const workplaceType = [...new Set(openPosition.map((i) => i.workplaceType))];

  return (
    <section className={style.positionsFilter}>
      <div className={style.positionsFilter__filters}>
        <select>
          {departments.map((dep, id) => (
            <option key={id} value={dep}>
              {dep}
            </option>
          ))}
        </select>
        <select>
          {experience.map((ex, id) => (
            <option key={id} value={experience}>
              {ex}
            </option>
          ))}
        </select>
        <select>
          {jobType.map((jp, id) => (
            <option key={id} value={jobType}>
              {jp}
            </option>
          ))}
        </select>
        <select>
          {workplaceType.map((w, id) => (
            <option key={id} value={workplaceType}>
              {w}
            </option>
          ))}
        </select>
        <div className={style.positionsFilter__filters_inpt_box}>
          <input type="text" placeholder="Search by keywords..." />
          <div>
            <img src={search} alt="search" />
          </div>
        </div>
      </div>

      <h2 className={style.positionsFilter__title}>Open Positions</h2>

      <div className={style.positionsFilter__cards}>
        {openPosition.map((ell) => {
          return (
            <div key={ell.id} className={style.positionsFilter__cards__card}>
              <div className={style.positionsFilter__cards__card_title_box}>
                <div className={style.positionsFilter__cards__card_svg_cont}>
                  <img
                    className={style.positionsFilter__cards__card_svg}
                    src={ell.icon}
                    alt={ell.title}
                  />
                </div>

                <h4 className={style.positionsFilter__cards__card_title}>
                  {ell.title}
                </h4>
              </div>

              <div>
                <div className={style.positionsFilter__cards__card_salary_box}>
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

                <div className={style.positionsFilter__cards__card_data_box}>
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
                <h6 className={style.positionsFilter__cards__card_title_skill}>
                  SKILLS
                </h6>

                <p className={style.positionsFilter__cards__card_summary}>
                  {ell.skillsSummary}
                </p>
              </div>

              <button className={style.positionsFilter__cards__card_btn}>
                Apply Now
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PositionsFilter;
