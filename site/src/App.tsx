import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import { detectInitialLang } from '@/content/languages';
import Home from '@/pages/Home';
import Education from '@/pages/Education';
import Subjects from '@/pages/Subjects';
import Projects from '@/pages/Projects';
import Activities from '@/pages/Activities';
import Plans from '@/pages/Plans';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';

function RootRedirect() {
  return <Navigate to={`/${detectInitialLang()}`} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:langParam" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="education" element={<Education />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="projects" element={<Projects />} />
          <Route path="activities" element={<Activities />} />
          <Route path="plans" element={<Plans />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
