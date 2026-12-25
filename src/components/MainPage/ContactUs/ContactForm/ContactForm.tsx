import style from "./contactForm.module.scss";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { useState, type RefObject } from "react";

import send from "./../../../../assets/images/send.svg";
import phoneSvg from "./images/phone.svg";
import emailSvg from "./images/email.svg";
import location from "./images/location.svg";

interface ContactFormProps {
  formRef?: RefObject<HTMLFormElement | null>;
}

const ContactForm = ({ formRef }: ContactFormProps) => {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [text, setText] = useState("");
  const [phone, setPhone] = useState("");

  const cleanPhoneDigits = phone.replace(/\D/g, "");
  const isFnameValid = fname.trim().length >= 3;
  const isLnameValid = lname.trim().length >= 3;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPhoneValid = cleanPhoneDigits.length >= 8; // враховує код країни + номер

  const [showErrors, setShowErrors] = useState(false);

  const errors = {
    fname: isFnameValid ? "" : "Please enter a valid first name",
    lname: isLnameValid ? "" : "Please enter a valid last name",
    email: isEmailValid ? "" : "Please enter a valid email address",
    phone: isPhoneValid ? "" : "Please enter a valid phone number",
  };

  const checkForm = (e: React.FormEvent) => {
    e.preventDefault();

    setShowErrors(true);

    const isValid =
      isFnameValid && isLnameValid && isEmailValid && isPhoneValid;

    if (!isValid) return;

    setFname("");
    setLname("");
    setEmail("");
    setCompany("");
    setText("");
    setPhone("");
    setShowErrors(false);
  };

  return (
    <section className={style.contactForm}>
      <div className={style.contactForm__main_container}>
        <form
          className={style.contactForm__main_container__form}
          onSubmit={checkForm}
          ref={formRef ?? null}
        >
          <h3>Send Us a Message</h3>

          <div
            className={style.contactForm__main_container__form__inpt_name_box}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                width: "100%",
              }}
            >
              <input
                value={fname}
                onChange={(e) => setFname(e.target.value)}
                type="text"
                placeholder="First Name"
                className={
                  style.contactForm__main_container__form__inpt_name_box__inpt_Fname
                }
              />
              {showErrors && errors.fname && (
                <p className={style.infoError}>{errors.fname}</p>
              )}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                width: "100%",
              }}
            >
              <input
                value={lname}
                onChange={(e) => setLname(e.target.value)}
                type="text"
                placeholder="Last Name"
                className={
                  style.contactForm__main_container__form__inpt_name_box__inpt_Lname
                }
              />
              {showErrors && errors.lname && (
                <p className={style.infoError}>{errors.lname}</p>
              )}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Email"
            />
            {showErrors && errors.email && (
              <p className={style.infoError}>{errors.email}</p>
            )}
          </div>

          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            type="text"
            placeholder="Company"
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <PhoneInput
              defaultCountry="us"
              value={phone}
              onChange={(value) => setPhone(value)}
              placeholder="Phone Number"
              className={style.contactForm__main_container__form__inpt_phone}
            />
            {showErrors && errors.phone && (
              <p className={style.infoError}>{errors.phone}</p>
            )}
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Message"
          />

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
              <img src={phoneSvg} alt="phone" />
              <div>
                <b>Email</b>
                <span>contact@catalystanalytics.io</span>
              </div>
            </div>
            <div
              className={style.contactForm__main_container__info_box__contact}
            >
              <img src={emailSvg} alt="email" />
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
