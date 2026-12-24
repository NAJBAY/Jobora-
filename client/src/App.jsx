import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Guard from './components/Guard.jsx';
import Home from './pages/Home.jsx';
import Jobs from './pages/Jobs.jsx';
import JobDetail from './pages/JobDetail.jsx';
import Learn from './pages/Learn.jsx';
import Companies from './pages/Companies.jsx';
import Recruiters from './pages/Recruiters.jsx';
import Blog from './pages/Blog.jsx';
import About from './pages/About.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Applications from './pages/Applications.jsx';
import Profile from './pages/Profile.jsx';
import AddJob from './pages/AddJob.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="jobs/:id" element={<JobDetail />} />
        <Route path="learn" element={<Learn />} />
        <Route path="companies" element={<Companies />} />
        <Route path="recruiters" element={<Recruiters />} />
        <Route path="blog" element={<Blog />} />
        <Route path="about" element={<About />} />
        <Route path="login" element={<Login />} />
        <Route path="dashboard" element={<Guard><Dashboard /></Guard>} />
        <Route path="applications" element={<Guard><Applications /></Guard>} />
        <Route path="profile" element={<Guard><Profile /></Guard>} />
        <Route path="add-job" element={<Guard><AddJob /></Guard>} />
        <Route path="*" element={<div className="container ph"><h1>404</h1><p>Page not found.</p></div>} />
      </Route>
    </Routes>
  );
}
