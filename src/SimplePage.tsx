import React from 'react';

const SimplePage: React.FC = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f5f5f5',
      color: '#333'
    }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
        Application is Working!
      </h1>
      
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem', textAlign: 'center', maxWidth: '600px' }}>
        This is a simple page that proves the React application is rendering correctly.
      </p>
      
      <div style={{
        backgroundColor: '#fff',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        maxWidth: '400px',
        width: '100%'
      }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Next Steps:</h2>
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>We've fixed the Node.js types issue</li>
          <li style={{ marginBottom: '0.5rem' }}>We've corrected the import paths</li>
          <li style={{ marginBottom: '0.5rem' }}>We've resolved context provider conflicts</li>
          <li style={{ marginBottom: '0.5rem' }}>Now we need to fix the HeroUI components</li>
        </ul>
      </div>
    </div>
  );
};

export default SimplePage;
