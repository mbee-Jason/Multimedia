import {createContext, useContext} from "react";
import {useAudioPlayer} from "../hooks/use-audio-player.jsx";

const playList = [
    { id: 1, title: "Opening Black Clover", src: "/audio/Op-BlackClover.mp3", imgSrc: "/image/covers/Op-BlackClover.jpg" },
    { id: 2, title: "Opening Call Of The Night", src: "/audio/Op-CallOfTheNight.mp3", imgSrc: "/image/covers/Op-CallOfTheNight.jpg" },
    { id: 3, title: "Opening Chainsaw Man", src: "/audio/Op-ChainsawMan.mp3", imgSrc: "/image/covers/Op-ChainsawMan.jpg" },
    { id: 4, title: "Opening Fire Force", src: "/audio/Op-Fire_Force.mp3", imgSrc: "/image/covers/Op-Fire_Force.jpg" },
    { id: 5, title: "Opening Jujutsu Kaisen", src: "/audio/Op-JJK.mp3", imgSrc: "/image/covers/Op-JJK.jpg" },
    { id: 6, title: "Opening Naruto Shippuden", src: "/audio/Op-NarutoShippuden.mp3", imgSrc: "/image/covers/Op-NarutoShippuden.jpg" },
    { id: 7, title: "Opening Shingeki no Kyojin", src: "/audio/Op-SNK.mp3", imgSrc: "/image/covers/Op-SNK.jpg" }
];

// Création du contexte dans le conteneur Audiocontexte
const  AudioContext = createContext(null);

//exportation de la fonction useAudioContexte pour l'utiliser dans les composants

export  const  useAudioContexte = () =>{
    const context = useContext(AudioContext);

    if (!context){
        throw new Error("useAudioContext doit être utilider dans AudioProvider");
    }
    return context;
};

// création du composant (livreur) AudioProvider qui va envelopper les composants enfants avec le context AudioContext de manière à ce que les enfants récupère les données stockés dans le context AudioContext

export const AudioProvider = ({ children }) =>{
    const audioPlayer = useAudioPlayer(playList);
    return <AudioContext.Provider value={audioPlayer}>{children}</AudioContext.Provider>
}