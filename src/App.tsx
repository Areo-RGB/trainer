import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Layout from './components/Layout';
import Home from './pages/Home';
import Kettenrechner from './pages/Kettenrechner';
import Timers from './pages/Timers';
import Farben from './pages/Farben';
import Intervall from './pages/Intervall';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kettenrechner" element={<Kettenrechner />} />
          <Route path="/timers" element={<Timers />} />
          <Route path="/farben" element={<Farben />} />
          <Route path="/intervall" element={<Intervall />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
