import styles from "../styles/ResumeButtonStyles.module.css";

function ResumeButton() {

    return (
        <a
            href="/DianaEscalante_Resume.pdf"
            download
            className={styles.button}
        >
            DOWNLOAD RESUME
            <span></span>
        </a>
    );
}

export default ResumeButton;