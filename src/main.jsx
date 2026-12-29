import { createRoot } from 'react-dom/client';
import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import Updates from './pages/Updates.jsx';
import Privacy from './pages/Privacy.jsx';
import DeleteData from './pages/DeleteData.jsx';
import Feedback from './pages/Feedback.jsx';
import './styles.css';

const PAGES = { home: Home, updates: Updates, privacy: Privacy, delete: DeleteData, feedback: Feedback };
const name = document.body.dataset.page;
const Page = PAGES[name] ?? Home;

createRoot(document.getElementById('root')).render(
  <Layout page={name}>
    <Page />
  </Layout>,
);
