import styles from "./progressBar.module.css"
import { Play } from "lucide-react"
import { Pause } from "lucide-react";
import {useAudioContexte} from "../context/audio-context.jsx";

function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

const ProgressBar = () =>{
    const {isPlying, currentTime, duration, play, pause, currentTrack} = useAudioContexte();
    if(currentTrack){
        return (
            <div>
                <div className={styles.container}>
                    <div className={styles.content}>
                        <progress value={currentTime} max={duration}></progress>
                        <div className={styles.timer}>
                            <span>{formatTime(currentTime)}</span>
                            <button onClick={isPlying ? pause : play}>
                                {
                                    isPlying ? <Pause /> : <Play />
                                }
                            </button>
                            <span>{formatTime(duration)}</span>
                        </div>
                    </div>
                </div>
            </div>
        )
    }else {
        return null;
    }

}
export default ProgressBar;