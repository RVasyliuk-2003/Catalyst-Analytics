import style from "./heroContact.module.scss";

import heroImg from "./images/contactImg.webp";
import imgAbsolute from "./../../../../assets/images/frame.svg";

const HeroContact = () => {
  return (
    <section className={style.heroContact}>
      <div className={style.heroContact__hero_container}>
        <div className={style.heroContact__text_box}>
          <h2 className={style.heroContact__h2}>Contact Us</h2>
          <p className={style.heroContact__p}>
            Get in touch with our team to discuss how we can help transform your
            business. We’re here to help.
          </p>
          <button className={style.heroContact__btn}>Get In Touch Now</button>
        </div>

        <img className={style.heroContact__img} src={heroImg} alt="heroImg" />
        <img
          className={style.imgAbsolute1}
          src={imgAbsolute}
          alt="imgAbsolute"
        />
        <img
          className={style.imgAbsolute2}
          src={imgAbsolute}
          alt="imgAbsolute"
        />
      </div>
    </section>
  );
};

export default HeroContact;
