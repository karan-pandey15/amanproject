import React, { createContext, useContext, useState, useEffect } from 'react';

const PropertyContext = createContext();

export const useProperties = () => useContext(PropertyContext);

export const PropertyProvider = ({ children }) => {
  // Property state
  const [properties, setProperties] = useState(() => {
    const saved = localStorage.getItem('properties');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Luxury Villa', location: 'Mumbai, MH', price: '2,50,00,000', description: 'Beautiful villa with sea view.' },
      { id: 2, title: 'Modern Apartment', location: 'Bangalore, KA', price: '1,20,00,000', description: 'Right in the heart of the tech hub.' }
    ];
  });

  // Users state for signup/login
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('app_users');
    return saved ? JSON.parse(saved) : [];
  });

  // Current logged in user
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('current_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('properties', JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem('app_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('current_user');
    }
  }, [currentUser]);

  const addProperty = (property) => {
    setProperties([...properties, { ...property, id: Date.now() }]);
  };

  const signup = (userData) => {
    const userExists = users.find(u => u.email === userData.email);
    if (userExists) return { success: false, message: 'User already exists' };
    
    setUsers([...users, userData]);
    return { success: true };
  };

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <PropertyContext.Provider value={{ 
      properties, 
      addProperty, 
      currentUser, 
      signup, 
      login, 
      logout 
    }}>
      {children}
    </PropertyContext.Provider>
  );
};
