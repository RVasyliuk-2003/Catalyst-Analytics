import style from "./heroCareer.module.scss";
import carerImg from "./images/careerImg.webp";
import { Link } from "react-router-dom";

import fone from "./../../../../assets/images/frame.svg";

const HeroCareer = () => {
  return (
    <section className={style.heroCareer}>
      <div className={style.heroCareer__container}>
        <div className={style.heroCareer__container_text}>
          <h1 className={style.heroCareer__container_text__title}>
            Build the Future with Us
          </h1>

          <p className={style.heroCareer__container_text__p}>
            We’re a team of builders, thinkers, and explorers using AI, machine
            learning, and blockchain to solve meaningful problems.
          </p>

          <Link
            to="/about-us"
            className={style.heroCareer__container_text__btn}
          >
            Explore Open Positions
          </Link>
        </div>

        <img
          className={style.heroCareer__container__hero_img}
          src={carerImg}
          alt="carerImg"
        />

        <img
          className={style.heroCareer__container__fone_img}
          src={fone}
          alt="fone"
        />

        <img
          className={style.heroCareer__container__fone_img2}
          src={fone}
          alt="fone"
        />
      </div>
    </section>
  );
};

export default HeroCareer;
