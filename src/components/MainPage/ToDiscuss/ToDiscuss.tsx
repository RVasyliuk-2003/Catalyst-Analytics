import style from "./toDiscuss.module.scss";
import { Link } from "react-router-dom";

const ToDiscuss = () => {
  return (
    <section className={style.toDiscuss}>
      <div className={style.toDiscuss__container}>
        <h2 className={style.toDiscuss__title}>READY TO DISCUSS</h2>
        <p className={style.toDiscuss__text}>
          Your Product Needs With <span>Catalyst Analytic</span> Experts?
        </p>
        <Link to="/contact-us" className={style.toDiscuss__btn}>
          Get In Touch
        </Link>
      </div>
    </section>
  );
};

export default ToDiscuss;
