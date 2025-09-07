import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainPage, SubPage } from './pages';
import ScrollToTop from './components/ScrollToTop';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/sub" element={<SubPage />} />
      </Routes>
    </Router>
  );
}

export default App;
