import { FileMusic, Pause, Play } from "lucide-react";
import styles from "./audio.module.css";
import ProgressBar from "../components/ProgressBar.jsx";
import { useAudioContexte } from "../context/audio-context.jsx";

const playList = [
    { id: 1, title: "Opening Black Clover", src: "/audio/Op-BlackClover.mp3", imgSrc: "/image/covers/Op-BlackClover.jpg" },
    { id: 2, title: "Opening Call Of The Night", src: "/audio/Op-CallOfTheNight.mp3", imgSrc: "/image/covers/Op-CallOfTheNight.jpg" },
    { id: 3, title: "Opening Chainsaw Man", src: "/audio/Op-ChainsawMan.mp3", imgSrc: "/image/covers/Op-ChainsawMan.jpg" },
    { id: 4, title: "Opening Fire Force", src: "/audio/Op-Fire_Force.mp3", imgSrc: "/image/covers/Op-Fire_Force.jpg" },
    { id: 5, title: "Opening Jujutsu Kaisen", src: "/audio/Op-JJK.mp3", imgSrc: "/image/covers/Op-JJK.jpg" },
    { id: 6, title: "Opening Naruto Shippuden", src: "/audio/Op-NarutoShippuden.mp3", imgSrc: "/image/covers/Op-NarutoShippuden.jpg" },
    { id: 7, title: "Opening Shingeki no Kyojin", src: "/audio/Op-SNK.mp3", imgSrc: "/image/covers/Op-SNK.jpg" }
];

const Audio = () => {
    const {
        play,
        pause,
        isPlying,
        currentTrack,
        setCurrentTrack
    } = useAudioContexte();

    const handleSelectTrack = (src) => {
        setCurrentTrack(src);
        play(src); // 👈 important
    };

    return (
        <div className="container">
            <h1 className="titleLink">
                Audio | <FileMusic />
            {/* ✅ Décision d’affichage AU NIVEAU DE LA PAGE */}
            {currentTrack && <ProgressBar />}
            </h1>


            <div className={styles.playListAudio}>
                {playList.map((track) => (
                    <div key={track.id} className={styles.audioItem}>
                        <img src={track.imgSrc} alt={track.title} />


                            <button
                                onClick={() =>
                                    currentTrack === track.src
                                        ? isPlying ? pause() : play()
                                        : handleSelectTrack(track.src)
                                }
                            >
                                {currentTrack === track.src && isPlying ? <Pause /> : <Play />}
                            </button>
                        <div className={styles.audioDetails}>
                            <p onClick={() => handleSelectTrack(track.src)}>
                                {track.title}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Audio;
