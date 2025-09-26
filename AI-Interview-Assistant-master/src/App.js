import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import UserForm from './components/UserForm';
import MicComponent from './components/MicComponent';
import Dashboard from './components/Dashboard';
import Info from './components/Info';
import ApplyForm from './components/ApplyForm';
import BehavioralTest from './components/BehavioralTest';
import TestScreen from './components/TestScreen'; 
import HRInterviewScreen from './components/HRInterviewScreen'; 

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/user-form" element={<UserForm />} />
          <Route path="/mic-component" element={<MicComponent />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/info" element={<Info />} />
          <Route path="/apply" element={<ApplyForm />} />
          <Route path="/behavioral-test" element={<BehavioralTest />} />
          <Route path="/test-screen" element={<TestScreen />} />
          <Route path="/hr-interview" element={<HRInterviewScreen />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
