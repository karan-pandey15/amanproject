import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useProperties } from '../context/PropertyContext';
import { MapPin, Plus } from 'lucide-react';
import Navigation from '../components/Navigation';

const PropertyList = () => {
  const { properties } = useProperties();
  const navigate = useNavigate();

  return (
    <>
      <Navigation />
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Featured Properties</h2>
          <Button variant="primary" onClick={() => navigate('/add')} className="d-flex align-items-center">
            <Plus size={18} className="me-1" /> Add New
          </Button>
        </div>
        
        <Row>
          {properties.map(property => (
            <Col md={6} lg={4} key={property.id} className="mb-4">
              <Card as={Link} to={`/property/${property.id}`} className="h-100 shadow-sm border-0 text-decoration-none text-dark property-card-hover">
                <div style={{ height: '200px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
                  🏠
                </div>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Card.Title className="fw-bold mb-0">{property.title}</Card.Title>
                    <Badge bg="primary-soft" className="text-primary px-2 py-1">New</Badge>
                  </div>
                  <div className="text-muted small d-flex align-items-center mb-3">
                    <MapPin size={14} className="me-1" /> {property.location}
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <span className="h5 fw-bold text-primary mb-0">₹{property.price}</span>
                    <Button variant="outline-primary" size="sm">View Details</Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        
        {properties.length === 0 && (
          <div className="text-center py-5">
            <p className="text-muted">No properties found. Start by adding one!</p>
            <Button variant="primary" onClick={() => navigate('/add')}>Add Property</Button>
          </div>
        )}
      </Container>
    </>
  );
};

export default PropertyList;
