import { useEffect, useRef, useState } from "react";
import styles from "../styles/BubbleBackgroundStyles.module.css";

interface Props {
    heroRef: React.RefObject<HTMLElement>;
}

export default function BubbleBackground({ heroRef }: Props) {
    const bubbleRef = useRef<HTMLDivElement>(null);
    const [insideHero, setInsideHero] = useState(true);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!heroRef.current) return;

        const observer = new IntersectionObserver(
            ([entry]) => setInsideHero(entry.isIntersecting),
            { threshold: 0.1 }
        );

        observer.observe(heroRef.current);
        return () => observer.disconnect();
    }, [heroRef]);

    useEffect(() => {
        const bubble = bubbleRef.current;
        if (!bubble) return;

        let curX = window.innerWidth / 2;
        let curY = window.innerHeight / 2;
        let tgX = curX;
        let tgY = curY;

        const speed = 0.18;
        const speedY = 0.15;

        const move = () => {
            curX += (tgX - curX) * speed;
            curY += (tgY - curY) * speedY;

            bubble.style.transform = `
                translate(${curX}px, ${curY}px)
                translate(-50%, -50%)
            `;

            requestAnimationFrame(move);
        };

        const onMove = (e: MouseEvent) => {
            tgX = e.clientX;
            tgY = e.clientY;
        };

        window.addEventListener("mousemove", onMove);
        move();

        return () => window.removeEventListener("mousemove", onMove);
    }, []);

    return (
        <div className={styles.gradientBg}>
            <svg className={styles.svg}>
                <defs>
                    <filter id="goo">
                        <feGaussianBlur stdDeviation="12" result="blur" />
                        <feColorMatrix
                            in="blur"
                            mode="matrix"
                            values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 25 -12
              "
                        />
                    </filter>
                </defs>
            </svg>

            <div className={`${styles.gradientsContainer} ${styles.gooOn}`}>
                <div className={styles.g1} />
                <div className={styles.g2} />
                <div className={styles.g3} />
                <div className={styles.g4} />
                <div className={styles.g5} />
                <div className={styles.g6} />
                <div className={styles.g7} />

                <div
                    ref={bubbleRef}
                    className={`${styles.cursorBubble} ${isVisible ? styles.visible : ''}`}
                />
            </div>
        </div>
    );
}