import style from "./contactForm.module.scss";

import send from "./../../../../assets/images/send.svg";
import phone from "./images/phone.svg";
import email from "./images/email.svg";
import location from "./images/location.svg";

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
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="Company" />
          <input
            type="tel"
            placeholder="Phone Number"
            className={style.contactForm__main_container__form__inpt_phone}
          />
          <textarea placeholder="Message" />

          <button
            type="submit"
            className={style.contactForm__main_container__form__btn}
          >
            Send <img src={send} alt="send" />
          </button>
        </form>

        <div className={style.contactForm__main_container__container_info}>
          <div className={style.contactForm__main_container__info_box}>
            <h3>Contact Information</h3>

            <div
              className={style.contactForm__main_container__info_box__contact}
            >
              <img src={phone} alt="phone" />
              <div>
                <b>Email</b>
                <span>contact@catalystanalytics.io</span>
              </div>
            </div>
            <div
              className={style.contactForm__main_container__info_box__contact}
            >
              <img src={email} alt="email" />
              <div>
                <b>Phone</b>
                <span>(469) 712-4672</span>
              </div>
            </div>
            <div
              className={style.contactForm__main_container__info_box__contact}
            >
              <img src={location} alt="location" />
              <div>
                <b>Office</b>
                <span>
                  5511 Parkcrest Dr, Suite 103 <br />
                  Austin, TX 78731 <br />
                  United States
                </span>
              </div>
            </div>
          </div>

          <div className={style.contactForm__main_container__info_box}>
            <h3>Contact Information</h3>
            <p className={style.contactForm__main_container__info_box__text}>
              Want to discuss your project in detail? Schedule a free 30-minute
              consultation with our team of experts. We'll help you understand
              how our solutions can benefit your business.
            </p>

            <button
              className={style.contactForm__main_container__info_box__btn}
            >
              Book a Meeting
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
