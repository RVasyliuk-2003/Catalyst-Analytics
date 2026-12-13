import style from "./applyNow.module.scss";
import { useState } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

export const ApplyNow = () => {
  const [phone, setPhone] = useState("");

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
      <PhoneInput
        defaultCountry="us"
        className={style.form__inpt_phone}
        placeholder="Phone Number"
        value={phone}
        onChange={(value) => setPhone(value)}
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
