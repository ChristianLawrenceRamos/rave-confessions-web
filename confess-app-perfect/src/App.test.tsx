import React from 'react';

export default function AppTest() {
  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'system-ui',
      background: '#fafafa',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: '#6d28d9' }}>✅ React is Working!</h1>
      <p>If you see this, React loaded successfully.</p>
      <p style={{ marginTop: '20px', padding: '10px', background: '#fff', borderRadius: '8px' }}>
        Next step: Check the browser console for errors.
      </p>
    </div>
  );
}
