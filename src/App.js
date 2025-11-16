import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Amazon Q Documentation</h1>
        <div className="links-container">
          <a href="https://docs.aws.amazon.com/amazonq/" target="_blank" rel="noopener noreferrer">
            Amazon Q User Guide
          </a>
          <a href="https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/" target="_blank" rel="noopener noreferrer">
            Amazon Q Developer Guide
          </a>
          <a href="https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/" target="_blank" rel="noopener noreferrer">
            Amazon Q Business Guide
          </a>
          <a href="https://aws.amazon.com/q/developer/" target="_blank" rel="noopener noreferrer">
            Amazon Q Developer Product Page
          </a>
          <a href="https://aws.amazon.com/q/business/" target="_blank" rel="noopener noreferrer">
            Amazon Q Business Product Page
          </a>
        </div>
      </header>
    </div>
  );
}

export default App;