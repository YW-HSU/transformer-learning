import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Basics from './pages/Basics';
import Mathematics from './pages/Mathematics';
import Architecture from './pages/Architecture';
import History from './pages/History';
import Future from './pages/Future';
import InteractiveDemo from './pages/InteractiveDemo';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="basics" element={<Basics />} />
        <Route path="mathematics" element={<Mathematics />} />
        <Route path="architecture" element={<Architecture />} />
        <Route path="history" element={<History />} />
        <Route path="future" element={<Future />} />
        <Route path="interactive" element={<InteractiveDemo />} />
      </Route>
    </Routes>
  );
}

export default App;
