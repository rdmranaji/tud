import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DesignHome from './pages/DesignHome';
import { ThankYou, NotFound } from './pages/Pages';
import { ServicesHub, ServicePage, CityPage, Designs, Projects, Calculator, HowItWorks, Contact, Partner, Guide, FaqPage, Offers } from './pages/Inner';
import { CITY_PAGES } from './data/pages';
import './styles.css';

export default function App() {
  return <Layout><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/design-your-home/" element={<DesignHome />} />
    <Route path="/design-gallery/" element={<Designs />} />
    <Route path="/projects/" element={<Projects />} />
    <Route path="/price-calculator/" element={<Calculator />} />
    <Route path="/services/" element={<ServicesHub />} />
    <Route path="/services/:slug/" element={<ServicePage />} />
    {CITY_PAGES.map((c) => <Route key={c.slug} path={`/${c.slug}/`} element={<CityPage slug={c.slug} />} />)}
    <Route path="/how-it-works/" element={<HowItWorks />} />
    <Route path="/experience-center/" element={<Contact />} />
    <Route path="/partner-with-us/" element={<Partner />} />
    <Route path="/guides/interior-cost-ahmedabad/" element={<Guide />} />
    <Route path="/faq/" element={<FaqPage />} />
    <Route path="/offers/" element={<Offers />} />
    <Route path="/thank-you/" element={<ThankYou />} />
    <Route path="*" element={<NotFound />} />
  </Routes></Layout>;
}
