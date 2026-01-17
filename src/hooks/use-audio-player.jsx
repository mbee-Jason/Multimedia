import { useEffect, useRef, useState } from "react";

export function useAudioPlayer(playList = []) {
    const [isPlying, setIsPlying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTrack, setCurrentTrack] = useState(null);

    const audioRef = useRef(new Audio());

    // 🔁 Met à jour le temps et la durée
    useEffect(() => {
        const audio = audioRef.current;

        const updateTime = () => setCurrentTime(audio.currentTime);
        const updateDuration = () => setDuration(audio.duration);

        audio.addEventListener("timeupdate", updateTime);
        audio.addEventListener("loadedmetadata", updateDuration);

        return () => {
            audio.removeEventListener("timeupdate", updateTime);
            audio.removeEventListener("loadedmetadata", updateDuration);
        };
    }, []);

    // ▶️ Change de piste
    useEffect(() => {
        if (currentTrack) {
            audioRef.current.src = currentTrack;
            audioRef.current.play()
                .then(() => setIsPlying(true))
                .catch(console.error);
        }
    }, [currentTrack]);

    // ⏭️ PASSER AU SUIVANT QUAND L’AUDIO FINIT
    useEffect(() => {
        const audio = audioRef.current;

        const handleEnded = () => {
            const index = playList.findIndex(
                track => track.src === currentTrack
            );

            // ⛔ Dernier audio → on stop
            if (index === -1 || index === playList.length - 1) {
                setIsPlying(false);
                return;
            }

            // ▶️ Audio suivant
            setCurrentTrack(playList[index + 1].src);
        };

        audio.addEventListener("ended", handleEnded);

        return () => {
            audio.removeEventListener("ended", handleEnded);
        };
    }, [currentTrack, playList]);

    const play = () => {
        audioRef.current.play();
        setIsPlying(true);
    };

    const pause = () => {
        audioRef.current.pause();
        setIsPlying(false);
    };

    return {
        isPlying,
        currentTime,
        duration,
        play,
        pause,
        currentTrack,
        setCurrentTrack
    };
}
