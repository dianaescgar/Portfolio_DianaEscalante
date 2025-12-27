import styles from "../styles/NavbarStyles.module.css";
import mailIcon from "../assets/Mail.svg";
import linkedinIcon from "../assets/Linkedin.svg";
import githubIcon from "../assets/Github.svg";

function Navbar() {

    return (
        <div className={styles.container}>
            <div className={styles.navItem}>
                <a href="#home">HOME</a>
                <a href="#work">FEATURED WORK</a>
                <a href="#about">ABOUT ME</a>
            </div>
            <div className={styles.contactItem}>
                <img className={styles.icon} src={mailIcon} alt="Mail" />
                <img className={styles.icon} src={linkedinIcon} alt="LinkedIn" />
                <img className={styles.icon} src={githubIcon} alt="GitHub" />
            </div>
        </div>
    );
}

export default Navbar;