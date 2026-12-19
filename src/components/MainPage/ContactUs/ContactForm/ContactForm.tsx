import style from "./contactForm.module.scss";
import send from "./../../../../assets/images/send.svg";

const ContactForm = () => {
  return (
    <section className={style.contactForm}>
      <div className={style.contactForm__main_container}>
        <form className={style.contactForm__main_container__form}>
          <h3>Send Us a Message</h3>

          <div
            className={style.contactForm__main_container__form__inpt_name_box}
          >
            <input
              type="text"
              placeholder="First Name"
              className={
                style.contactForm__main_container__form__inpt_name_box__inpt_Fname
              }
            />
            <input
              type="text"
              placeholder="Last Name"
              className={
                style.contactForm__main_container__form__inpt_name_box__inpt_Lname
              }
            />
          </div>
          <input
            type="email"
            placeholder="Email"
          />
          <input
            type="text"
            placeholder="Company"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className={style.contactForm__main_container__form__inpt_phone}
          />
          <textarea
            placeholder="Message"
          />

          <button
            type="submit"
            className={style.contactForm__main_container__form__btn}
          >
            Send <img src={send} alt="send" />
          </button>
        </form>

        <div>
          <div className={style.contactForm__main_container__info_box}>
            <h3>Contact Information</h3>
          </div>
          <div className={style.contactForm__main_container__info_box2}>
            <h3>Contact Information</h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
