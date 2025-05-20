import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Simple test page with no external dependencies
 */
const SimpleTestPage: React.FC = () => {
  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      backgroundColor: '#f3f4f6', 
      padding: '1rem' 
    }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '28rem', 
        backgroundColor: 'white', 
        padding: '2rem', 
        borderRadius: '0.5rem', 
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' 
      }}>
        <h1 style={{ 
          marginBottom: '1rem', 
          textAlign: 'center', 
          fontSize: '1.5rem', 
          fontWeight: 'bold', 
          color: '#1f2937' 
        }}>Simple Test Page</h1>
        
        <p style={{ 
          marginBottom: '1.5rem', 
          textAlign: 'center', 
          color: '#4b5563' 
        }}>
          If you can see this page, the app is now rendering correctly.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/login" style={{ 
            backgroundColor: '#2563eb', 
            color: 'white', 
            padding: '0.5rem 1rem', 
            borderRadius: '0.375rem', 
            textDecoration: 'none'
          }}>
            Login Page
          </Link>
          
          <Link to="/register" style={{ 
            backgroundColor: '#10b981', 
            color: 'white', 
            padding: '0.5rem 1rem', 
            borderRadius: '0.375rem', 
            textDecoration: 'none'
          }}>
            Register Page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SimpleTestPage;
