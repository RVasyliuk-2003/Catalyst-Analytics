import style from "./applyNow.module.scss";
import addFileSvg from "./../images/Vector.svg";
import { useState, useRef } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { Turnstile } from "@marsidev/react-turnstile";

export const ApplyNow = () => {
  const [phone, setPhone] = useState("");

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

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaToken) {
      alert("Будь ласка, підтвердіть, що ви не робот");
      return;
    }
    // Далі формуєш FormData (бо є файл) і відправляєш на сервер / Telegram / Supabase
  };

  handleSubmit;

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

      <button className={style.form__btn}>Submit Application</button>
    </form>
  );
};
