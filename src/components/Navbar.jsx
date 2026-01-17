import { Link } from 'react-router-dom';
import { House } from 'lucide-react';
import { FileMusic } from 'lucide-react';
import { FileImage } from 'lucide-react';
import { Ban } from 'lucide-react';
import styles from './navbar.module.css'

const Navbar = () => {
    return (
        <header className={styles.container}>
            <h2>N.</h2>
            
            <nav className={styles.navbar}>
                <Link to="/" ><House /></Link>
                <Link to="/audio"><FileMusic /></Link>
                <Link to="/image"><FileImage /></Link>
                <Link to="/NotFound"><Ban /></Link>
            </nav>
        </header>
    )
}
export default Navbar;