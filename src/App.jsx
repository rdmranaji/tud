import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DesignHome from './pages/DesignHome';
import { ThankYou, NotFound } from './pages/Pages';
import './styles.css';

export default function App() {
  return <Layout><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/design-your-home/" element={<DesignHome />} />
    <Route path="/thank-you/" element={<ThankYou />} />
    <Route path="*" element={<NotFound />} />
  </Routes></Layout>;
}
