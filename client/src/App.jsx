import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Login from './components/Login';
import Register from './components/Register';
import CreateSurvey from './components/CreateSurvey';
import TakeSurvey from './components/TakeSurvey';
import SurveyResults from './components/SurveyResults';
import Dashboard from './pages/Dashboard';

const App = () => {
  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create" element={<CreateSurvey />} />
        <Route path="/take/:id" element={<TakeSurvey />} />
        <Route path="/results/:id" element={<SurveyResults />} />
      </Routes>
    </>
  );
};
export default App;
