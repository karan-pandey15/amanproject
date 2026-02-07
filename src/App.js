import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { PropertyProvider, useProperties } from './context/PropertyContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PropertyList from './pages/PropertyList';
import AddProperty from './pages/AddProperty';
import PropertyDetail from './pages/PropertyDetail';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useProperties();
  if (!currentUser) return <Navigate to="/login" />;
  return children;
};

function App() {
  return (
    <PropertyProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={
            <ProtectedRoute>
              <PropertyList />
            </ProtectedRoute>
          } />
          <Route path="/add" element={
            <ProtectedRoute>
              <AddProperty />
            </ProtectedRoute>
          } />
          <Route path="/property/:id" element={
            <ProtectedRoute>
              <PropertyDetail />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </PropertyProvider>
  );
}

export default App;
