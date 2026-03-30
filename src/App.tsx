import { HashRouter, Routes, Route } from 'react-router-dom';
import DiscographyPage from './pages/DiscographyPage';
import AlbumLinksPage from './pages/AlbumLinksPage';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<DiscographyPage />} />
        <Route path="/album/:slug" element={<DiscographyPage />} />
        <Route path="/album/:slug/links" element={<AlbumLinksPage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
