import styles from "../styles/VerticalStripStyles.module.css";

function VerticalStrip() {
    const text = "diana escalante portfolio ⟡˚⊹ ";

    return (
        <div className={styles.verticalStrip}>
            <div className={styles.marquee}>
                <div className={styles.marqueeContent}>
                    {text.repeat(20)}
                </div>
            </div>
        </div>
    );
}

export default VerticalStrip;