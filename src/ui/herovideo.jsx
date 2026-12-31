import styles from './modules/herovideo.module.css';

export default function Herovideo() {
    return(
        <div className={styles.herovideo}>
            <video autoPlay muted loop>
                <source src="https://media.bbf.com/uploads/Homepage_v2_9443f88e54.mp4" type="video/webm" />
            </video>
        </div>
    )
}