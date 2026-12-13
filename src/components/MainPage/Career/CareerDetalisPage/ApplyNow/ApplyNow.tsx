import style from "./applyNow.module.scss";

export const ApplyNow = () => {
  return (
    <form className={style.form}>
      <h2 className={style.form__tilte}>Apply Now</h2>
      <div className={style.form__name_box}>
        <input
          className={style.form__inpts_name}
          placeholder="First Name*"
          type="text"
        />
        <input
          className={style.form__inpts_name}
          placeholder="Last Name*"
          type="text"
        />
      </div>
      <input placeholder="Email*" type="email" />
      <input placeholder="Headline (Optional)" type="text" />
      <input
        className={style.form__inpt_phone}
        placeholder="Phone Number"
        type="tel"
      />
      <textarea
        className={`${style.form__inpt} ${style.form__textera}`}
        placeholder="Application Submission"
      ></textarea>

      <div className={style.add_file}></div>

      <button className={style.form__btn}>Submit Application</button>
    </form>
  );
};
