import { House } from 'lucide-react';
import { TvMinimal } from 'lucide-react';
import styles from  "./home.module.css"

const Home = () => {
    return (
        <div className="container">
            <h1 className="titleLink">Home | <House/></h1>
            <div className={styles.content}>
                Welcome to the Multimedia Gallery! Explore a diverse collection of images and audio files. Navigate through the sections using the links above to discover stunning visuals, captivating videos, and immersive audio experiences. Enjoy your visit!
            </div>

            <div className={styles.window}>
                <TvMinimal />
            </div>
            
        </div>
    )
}

export default Home;