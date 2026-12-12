import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Carte from './pages/Carte'
import Ile from './pages/Ile'
import Album from './pages/Album'
import JeuDesSons from './games/JeuDesSons'
import JeuSyllabes from './games/JeuSyllabes'
import JeuEcrire from './games/JeuEcrire'
import JeuSuite from './games/JeuSuite'
import JeuCompter from './games/JeuCompter'
import JeuIntrus from './games/JeuIntrus'
import JeuMemoire from './games/JeuMemoire'
import JeuDictee from './games/JeuDictee'
import JeuRelier from './games/JeuRelier'
import JeuMajuscules from './games/JeuMajuscules'
import JeuTracer from './games/JeuTracer'

// Chaque URL correspond à un écran.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Carte />} />
        <Route path="/album" element={<Album />} />
        <Route path="/:categorieId" element={<Ile />} />
        <Route path="/lecture/sons" element={<JeuDesSons jeuId="sons" type="voyelle" />} />
        <Route path="/lecture/syllabes" element={<JeuDesSons jeuId="syllabes" type="syllabe" />} />
        <Route path="/lecture/construire" element={<JeuSyllabes jeuId="construire" />} />
        <Route path="/lecture/mots" element={<JeuDesSons jeuId="mots" type="mot" />} />
        <Route path="/lecture/ecrire" element={<JeuEcrire jeuId="ecrire" />} />
        <Route path="/logique/suite" element={<JeuSuite jeuId="suite" />} />
        <Route path="/logique/compter" element={<JeuCompter jeuId="compter" />} />
        <Route path="/logique/intrus" element={<JeuIntrus jeuId="intrus" />} />
        <Route path="/logique/memoire" element={<JeuMemoire jeuId="memoire" />} />
        <Route path="/ecriture/dictee" element={<JeuDictee jeuId="dictee" />} />
        <Route path="/ecriture/relier" element={<JeuRelier jeuId="relier" />} />
        <Route path="/ecriture/majuscules" element={<JeuMajuscules jeuId="majuscules" />} />
        <Route path="/ecriture/tracer" element={<JeuTracer jeuId="tracer" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
