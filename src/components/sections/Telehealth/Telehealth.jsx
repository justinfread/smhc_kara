import styles from "./Telehealth.module.css";
import telehealthBackground from "../../../assets/telehealth-bg.webp";

// Replace these with Karla's public Tebra booking and Facebook URLs.
const TEBRA_URL = "";
const FACEBOOK_URL = "";

const Telehealth = () => {
  return (
    <section
      id="telehealth"
      className={styles.telehealth}
      aria-labelledby="telehealth-heading"
      style={{ backgroundImage: `url(${telehealthBackground})` }}
    >
      <div className={styles.overlay}>
        <div className={styles.container}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>Simply Medical · Virtual Care</p>

            <h2 id="telehealth-heading" className={styles.heading}>
              Telehealth Now Available
              <span className={styles.highlight}>Throughout Texas</span>
            </h2>

            <p className={styles.description}>
              Simply Medical now offers telehealth appointments for patients
              across the entire state of Texas. Connect with Karla from the
              comfort of home for medical concerns appropriate for a virtual visit.
            </p>

            <div>
              {/* Phone */}
              <a href="tel:+19038691405" className={styles.card}>
                <p className={styles.primaryLink}>Call or Text</p>
              </a>  
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Telehealth;
