import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useProperties } from '../context/PropertyContext';
import { ArrowLeft, Save } from 'lucide-react';
import Navigation from '../components/Navigation';

const AddProperty = () => {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    description: ''
  });
  const [error, setError] = useState('');
  const { addProperty } = useProperties();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.location || !formData.price || !formData.description) {
      setError('Please fill in all fields');
      return;
    }
    addProperty(formData);
    navigate('/');
  };

  return (
    <>
      <Navigation />
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Button 
              variant="link" 
              className="text-decoration-none p-0 mb-3 d-flex align-items-center"
              onClick={() => navigate('/')}
            >
              <ArrowLeft size={18} className="me-1" /> Back to List
            </Button>
            
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4">
                <h3 className="fw-bold mb-4">Post New Property</h3>
                {error && <Alert variant="danger">{error}</Alert>}
                
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-medium">Property Title</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="e.g. 3 BHK Luxury Apartment"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-medium">Location</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="e.g. Worli, Mumbai"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-medium">Price</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>₹</InputGroup.Text>
                      <Form.Control 
                        type="text" 
                        placeholder="e.g. 1,50,00,000"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-medium">Description</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      rows={4}
                      placeholder="Describe the property features, amenities, etc."
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                  </Form.Group>

                  <Button variant="primary" type="submit" className="w-100 py-2 fw-bold d-flex align-items-center justify-content-center">
                    <Save size={18} className="me-2" /> List Property
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default AddProperty;
