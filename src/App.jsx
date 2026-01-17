import './index.css'
import Navbar from './components/Navbar'
import AppRouter from './router/Approuter'
import {AudioProvider} from "./context/audio-context.jsx";

function App() {

  return (
    <main>
      <AudioProvider>
          <Navbar/>
          <AppRouter/>
      </AudioProvider>
    </main>
  )
}

export default App
