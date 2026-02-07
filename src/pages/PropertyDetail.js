import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Toast, ToastContainer } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useProperties } from '../context/PropertyContext';
import { ArrowLeft, MapPin, MessageCircle, Share2, Heart } from 'lucide-react';
import Navigation from '../components/Navigation';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { properties } = useProperties();
  const [showToast, setShowToast] = useState(false);

  const property = properties.find(p => p.id === parseInt(id));

  if (!property) {
    return (
      <>
        <Navigation />
        <Container className="text-center py-5">
          <h3>Property not found</h3>
          <Button variant="primary" onClick={() => navigate('/')}>Back to List</Button>
        </Container>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <Container className="pb-5">
        <Button 
          variant="link" 
          className="text-decoration-none p-0 mb-4 d-flex align-items-center"
          onClick={() => navigate('/')}
        >
          <ArrowLeft size={18} className="me-1" /> Back to listings
        </Button>

        <Row>
          <Col lg={8}>
            <Card className="shadow-sm border-0 mb-4 overflow-hidden">
              <div style={{ height: '400px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>
                🏠
              </div>
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <Badge bg="primary" className="mb-2">For Sale</Badge>
                    <h1 className="fw-bold mb-1">{property.title}</h1>
                    <div className="text-muted d-flex align-items-center">
                      <MapPin size={18} className="me-1" /> {property.location}
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <Button variant="outline-secondary" size="sm" className="rounded-circle p-2">
                      <Heart size={18} />
                    </Button>
                    <Button variant="outline-secondary" size="sm" className="rounded-circle p-2">
                      <Share2 size={18} />
                    </Button>
                  </div>
                </div>

                <hr className="my-4" />

                <h4 className="fw-bold mb-3">Description</h4>
                <p className="text-secondary lead-sm" style={{ lineHeight: '1.8' }}>
                  {property.description}
                </p>

                <h4 className="fw-bold mt-4 mb-3">Features</h4>
                <Row>
                  <Col xs={6} md={3} className="mb-3 text-center">
                    <div className="p-3 bg-light rounded-3">
                      <div className="fw-bold">3 BHK</div>
                      <div className="small text-muted">Config</div>
                    </div>
                  </Col>
                  <Col xs={6} md={3} className="mb-3 text-center">
                    <div className="p-3 bg-light rounded-3">
                      <div className="fw-bold">Ready</div>
                      <div className="small text-muted">Status</div>
                    </div>
                  </Col>
                  <Col xs={6} md={3} className="mb-3 text-center">
                    <div className="p-3 bg-light rounded-3">
                      <div className="fw-bold">East</div>
                      <div className="small text-muted">Facing</div>
                    </div>
                  </Col>
                  <Col xs={6} md={3} className="mb-3 text-center">
                    <div className="p-3 bg-light rounded-3">
                      <div className="fw-bold">Garden</div>
                      <div className="small text-muted">View</div>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="shadow-sm border-0 sticky-top" style={{ top: '100px' }}>
              <Card.Body className="p-4">
                <div className="mb-4">
                  <div className="text-muted small mb-1">Price</div>
                  <h2 className="fw-bold text-primary mb-0">₹{property.price}</h2>
                </div>
                
                <Button 
                  variant="primary" 
                  className="w-100 py-3 fw-bold mb-3 d-flex align-items-center justify-content-center"
                  onClick={() => setShowToast(true)}
                >
                  <MessageCircle size={20} className="me-2" /> Contact Owner
                </Button>
                
                <Button variant="outline-primary" className="w-100 py-2 fw-bold">
                  Schedule Tour
                </Button>

                <div className="mt-4 p-3 border rounded-3 bg-light">
                  <div className="d-flex align-items-center mb-2">
                    <div className="rounded-circle bg-primary text-white p-2 me-2">AD</div>
                    <div>
                      <div className="fw-bold small">Aman Developer</div>
                      <div className="text-muted" style={{ fontSize: '0.75rem' }}>Verified Seller</div>
                    </div>
                  </div>
                  <Button variant="link" size="sm" className="text-decoration-none p-0 fw-bold">View Profile</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <ToastContainer position="bottom-center" className="pb-4">
          <Toast show={showToast} onClose={() => setShowToast(false)} delay={3000} autohide className="bg-success text-white">
            <Toast.Header closeButton={false} className="bg-success text-white border-0">
              <strong className="me-auto">Success</strong>
            </Toast.Header>
            <Toast.Body>Inquiry sent successfully! The owner will contact you shortly.</Toast.Body>
          </Toast>
        </ToastContainer>
      </Container>
    </>
  );
};

export default PropertyDetail;
