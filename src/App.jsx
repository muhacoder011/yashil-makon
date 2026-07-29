import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Home from './Home';
import Register from './Register';
import Login from './Login';
import Dashboard from './Dashboard';
import Admin from './Admin';
import DirectionAdmin from './DirectionAdmin';
import Rating from './Rating';
import Yonalishlar from './Yonalishlar';
import Profile from './Profile';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="admin" element={<Admin />} />
        <Route path="admin/directions/:id" element={<DirectionAdmin />} />
        <Route path="rating" element={<Rating />} />
        <Route path="yonalishlar" element={<Yonalishlar />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default App;
