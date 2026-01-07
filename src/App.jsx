import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './context/ProtectedRoute';

import MainLayout from './layouts/MainLayout';
import ProfileLayout from './layouts/ProfileLayout';

import Home from './pages/Home';
import Cars from './pages/Cars';
import CarDetails from './pages/CarDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import ProfileInfo from './pages/Profile/ProfileInfo';
import MyReservations from './pages/Profile/MyReservations';
import MyContracts from './pages/Profile/MyContracts';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* All routes wrapped in MainLayout (Navbar/Footer) */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/cars/:id" element={<CarDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes wrapped in ProfileLayout (Sidebar) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/profile" element={<ProfileLayout />}>
                <Route index element={<ProfileInfo />} />
                <Route path="reservations" element={<MyReservations />} />
                <Route path="contracts" element={<MyContracts />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;