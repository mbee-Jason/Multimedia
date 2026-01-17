import { Routes, Route } from 'react-router-dom';
import Home from '../pages/home.jsx';
import Image from '../pages/image.jsx';
import Audio from '../pages/audio.jsx';
import NotFound from '../pages/NotFound.jsx';
import {AudioProvider} from "../context/audio-context.jsx";

const AppRouter = () => {
    return(
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/image' element={<Image />} />
            <Route path='/audio' element={<Audio />} />
            <Route path='*' element={<NotFound />} />
        </Routes>
    );
}

export default AppRouter;