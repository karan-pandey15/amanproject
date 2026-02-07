import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useProperties } from '../context/PropertyContext';
import { User, LogOut, Home } from 'lucide-react';

const Navigation = () => {
  const { currentUser, logout } = useProperties();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm sticky-top mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-primary d-flex align-items-center">
          <Home className="me-2" /> Mini Property
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {currentUser && (
              <>
                <div className="d-flex align-items-center me-3 text-secondary">
                  <User size={18} className="me-1" />
                  <span className="small fw-medium">{currentUser.email}</span>
                </div>
                <Nav.Link as={Link} to="/" className="fw-medium">Browse</Nav.Link>
                <Nav.Link as={Link} to="/add" className="fw-medium">Add Property</Nav.Link>
                <Button 
                  variant="outline-danger" 
                  size="sm" 
                  className="ms-2 d-flex align-items-center"
                  onClick={handleLogout}
                >
                  <LogOut size={14} className="me-1" /> Logout
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
