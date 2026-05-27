import React, { useState, useEffect } from 'react';
import { AppLayout } from './layouts/AppLayout';
import { Index } from './pages/Index';
import { Daily } from './pages/Daily';
import { Demon } from './pages/Demon';
import { Archive } from './pages/Archive';
import { Profile } from './pages/Profile';

function App() {
  const [currentPath, setCurrentPath] = useState('/');

  // Simple client-side routing
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    // Listen for browser back/forward
    window.addEventListener('popstate', handlePopState);
    
    // Set initial path
    setCurrentPath(window.location.pathname);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const navigate = (path: string) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/daily':
        return <Daily />;
      case '/demon':
        return <Demon />;
      case '/archive':
        return <Archive />;
      case '/profile':
        return <Profile />;
      default:
        return <Index />;
    }
  };

  return (
    <AppLayout activeTab={currentPath} onTabChange={navigate}>
      {renderPage()}
    </AppLayout>
  );
}

export default App;
