import style from "./applyNow.module.scss";
import addFileSvg from "./../images/Vector.svg";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { Turnstile } from "@marsidev/react-turnstile";
import { useRef, useState, type RefObject } from "react";

interface ApplyNowProps {
  formRef?: RefObject<HTMLFormElement | null>;
}

export const ApplyNow = ({ formRef }: ApplyNowProps) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) setFile(selectedFile);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) setFile(droppedFile);
  };

  // for turnstile
  // -----------------------------------------------------------------------------------------------------
  // -----------------------------------------------------------------------------------------------------

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaToken) {
      alert("Будь ласка, підтвердіть, що ви не робот");
      return;
    }
    // Далі формується FormData (бо є файл) і відправляється на сервер / Telegram / Supabase
  };

  handleSubmit;

  // -----------------------------------------------------------------------------------------------------
  // -----------------------------------------------------------------------------------------------------

  const [phone, setPhone] = useState("");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [headline, setHeadline] = useState("");
  const [message, setMessage] = useState("");

  const cleanPhoneDigits = phone.replace(/\D/g, "");

  const isFnameValid = fname.trim().length >= 3;
  const isLnameValid = lname.trim().length >= 3;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPhoneValid = cleanPhoneDigits.length >= 8; // враховує код країни + номер

  const [submitted, setSubmitted] = useState(false);

  const errors = {
    fname: isFnameValid ? "" : "Please enter a valid first name",
    lname: isLnameValid ? "" : "Please enter a valid last name",
    email: isEmailValid ? "" : "Please enter a valid email address",
    phone: isPhoneValid ? "" : "Please enter a valid phone number",
  };

  const hasErrors = Object.values(errors).some(Boolean);

  const formCheck = (e: React.FormEvent) => {
    e.preventDefault();

    setSubmitted(true);
    if (hasErrors) return;
    if (!captchaToken) {
      alert("...");
      return;
    }

    setFname("");
    setLname("");
    setEmail("");
    setPhone("");
    setHeadline("");
    setMessage("");
    setFile(null);
  };

  return (
    <form className={style.form} ref={formRef ?? null} onSubmit={formCheck}>
      <h2 className={style.form__tilte}>Apply Now</h2>
      <div className={style.form__name_box}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            width: "100%",
          }}
        >
          <input
            className={style.form__inpts_name}
            placeholder="First Name*"
            type="text"
            value={fname}
            onChange={(e) => setFname(e.target.value)}
          />
          {submitted && errors.fname && (
            <span className={style.infoError}>{errors.fname}</span>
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
            className={style.form__inpts_name}
            placeholder="Last Name*"
            type="text"
            value={lname}
            onChange={(e) => setLname(e.target.value)}
          />
          {submitted && errors.lname && (
            <span className={style.infoError}>{errors.lname}</span>
          )}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <input
          placeholder="Email*"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {submitted && errors.email && (
          <span className={style.infoError}>{errors.email}</span>
        )}
      </div>

      <input
        placeholder="Headline (Optional)"
        type="text"
        value={headline}
        onChange={(e) => setHeadline(e.target.value)}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        <PhoneInput
          defaultCountry="us"
          className={style.form__inpt_phone}
          placeholder="Phone Number"
          value={phone}
          onChange={(value) => setPhone(value)}
        />
        {submitted && errors.phone && (
          <span className={style.infoError}>{errors.phone}</span>
        )}
      </div>

      <textarea
        className={`${style.form__inpt} ${style.form__textera}`}
        placeholder="Application Submission"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>

      <div
        className={`${style.dropzone} ${isDragging ? style.dropzoneActive : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          hidden
          onChange={handleFileChange}
        />

        <img src={addFileSvg} alt="addFileSvg" />

        {file ? (
          <p>
            Selected: <strong>{file.name}</strong>
            <button
              className={style.removeBtn}
              type="button"
              onClick={() => setFile(null)}
            >
              Remove
            </button>
          </p>
        ) : (
          <p>
            Drag & Drop File Here or{" "}
            <button
              type="button"
              className={style.browseLink}
              onClick={() => fileInputRef.current?.click()}
            >
              Browse File
            </button>
          </p>
        )}
      </div>

      <Turnstile
        siteKey="0x4AAAAAAGtwNwpgN9_rr_td"
        options={{ theme: "light" }} // or "dark"
        onSuccess={(token) => setCaptchaToken(token)}
        onExpire={() => setCaptchaToken(null)}
      />

      <button
        type="submit"
        // onClick={(e) => formCheck(e)}
        className={style.form__btn}
      >
        Submit Application
      </button>
    </form>
  );
};
