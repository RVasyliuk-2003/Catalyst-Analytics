import style from "./positionsFilter.module.scss";
import { openPosition } from "./openPosition";
import { useState } from "react";
import { Link } from "react-router-dom";

import search from "./../../../../assets/images/search.svg";

const PositionsFilter = () => {
  const departments = [...new Set(openPosition.map((i) => i.department))];
  const experience = [...new Set(openPosition.map((i) => i.experience))];
  const jobType = [...new Set(openPosition.map((i) => i.jobType))];
  const workplaceType = [...new Set(openPosition.map((i) => i.workplaceType))];

  const [isDepart, setIsDepart] = useState("All Departments");
  const [isExpir, setIsExpir] = useState("All experience");
  const [isjobs, setIsJobse] = useState("All jobs");
  const [isWorks, setIsWorks] = useState("All Works");
  const [isSearch, setIsSearch] = useState("");

  const renderJobs = openPosition.filter((ell) => {
    if (isDepart !== ell.department && isDepart !== "All Departments") {
      return false;
    }
    if (isExpir !== ell.experience && isExpir !== "All experience") {
      return false;
    }
    if (isjobs !== ell.jobType && isjobs !== "All jobs") {
      return false;
    }
    if (isWorks !== ell.workplaceType && isWorks !== "All Works") {
      return false;
    }

    const query = isSearch.trim().toLowerCase();

    if (query) {
      const titl = ell.title.toLowerCase().includes(query);
      const skils = ell.skillsSummary.toLowerCase().includes(query);
      const dep = ell.department.toLowerCase().includes(query);

      if (!titl && !skils && !dep) {
        return false;
      }
    }

    return true;
  });

  // const refID = useRef(openPosition.map((el) => el.id));

  return (
    <section className={style.positionsFilter}>
      <div className={style.positionsFilter__filters}>
        <div className={style.positionsFilter__select_box}>
          <select
            className={style.positionsFilter__select}
            value={isDepart}
            onChange={(e) => setIsDepart(e.target.value)}
          >
            <option value="All Departments">All Departments</option>
            {departments.map((dep, id) => (
              <option key={id} value={dep}>
                {dep}
              </option>
            ))}
          </select>
          <svg
            className={style.positionsFilter__arrow}
            width="9"
            height="8"
            viewBox="0 0 9 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M0.176272 1.2995L3.40777 6.8965C3.82027 7.6115 4.49527 7.6115 4.90777 6.8965L8.13927 1.299C8.55227 0.584 8.21427 0 7.38927 0H0.926271C0.101272 0 -0.236728 0.5845 0.176272 1.2995Z"
              fill="white"
            />
          </svg>
        </div>

        <div className={style.positionsFilter__select_box}>
          <select
            className={style.positionsFilter__select}
            value={isExpir}
            onChange={(e) => setIsExpir(e.target.value)}
          >
            <option value="All experience">All experience</option>
            {experience.map((ex, id) => (
              <option key={id} value={ex}>
                {ex}
              </option>
            ))}
          </select>
          <svg
            className={style.positionsFilter__arrow}
            width="9"
            height="8"
            viewBox="0 0 9 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M0.176272 1.2995L3.40777 6.8965C3.82027 7.6115 4.49527 7.6115 4.90777 6.8965L8.13927 1.299C8.55227 0.584 8.21427 0 7.38927 0H0.926271C0.101272 0 -0.236728 0.5845 0.176272 1.2995Z"
              fill="white"
            />
          </svg>
        </div>

        <div className={style.positionsFilter__select_box}>
          <select
            className={style.positionsFilter__select}
            value={isjobs}
            onChange={(e) => setIsJobse(e.target.value)}
          >
            <option value="All jobs">All jobs</option>
            {jobType.map((jp, id) => (
              <option key={id} value={jp}>
                {jp}
              </option>
            ))}
          </select>
          <svg
            className={style.positionsFilter__arrow}
            width="9"
            height="8"
            viewBox="0 0 9 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M0.176272 1.2995L3.40777 6.8965C3.82027 7.6115 4.49527 7.6115 4.90777 6.8965L8.13927 1.299C8.55227 0.584 8.21427 0 7.38927 0H0.926271C0.101272 0 -0.236728 0.5845 0.176272 1.2995Z"
              fill="white"
            />
          </svg>
        </div>

        <div className={style.positionsFilter__select_box}>
          <select
            className={style.positionsFilter__select}
            value={isWorks}
            onChange={(e) => setIsWorks(e.target.value)}
          >
            <option value="All Works">All Works</option>
            {workplaceType.map((w, id) => (
              <option key={id} value={w}>
                {w}
              </option>
            ))}
          </select>
          <svg
            className={style.positionsFilter__arrow}
            width="9"
            height="8"
            viewBox="0 0 9 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M0.176272 1.2995L3.40777 6.8965C3.82027 7.6115 4.49527 7.6115 4.90777 6.8965L8.13927 1.299C8.55227 0.584 8.21427 0 7.38927 0H0.926271C0.101272 0 -0.236728 0.5845 0.176272 1.2995Z"
              fill="white"
            />
          </svg>
        </div>
        <div className={style.positionsFilter__filters_inpt_box}>
          <input
            value={isSearch}
            onChange={(e) => setIsSearch(e.target.value)}
            type="text"
            placeholder="Search by keywords..."
          />
          <div>
            <img src={search} alt="search" />
          </div>
        </div>
      </div>

      <h2 className={style.positionsFilter__title}>Open Positions</h2>

      <div className={style.positionsFilter__cards}>
        {renderJobs.map((ell) => {
          // const jopID = renderJobs.find((j) => j.id === refID);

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

              <Link
                to={`/CareerDetalisPage/${ell.id}`}
                className={style.positionsFilter__cards__card_btn}
                target="_blank"
              >
                Apply Now
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PositionsFilter;
