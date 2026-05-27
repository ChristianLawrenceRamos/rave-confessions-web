
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "next-themes";
import React from "react";
import App from "./App.tsx";
import "./index.css";

// Error boundary component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("App Error:", error);
    console.error("Error Info:", errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ 
          padding: "20px", 
          fontFamily: "system-ui", 
          textAlign: "center",
          color: "#dc2626"
        }}>
          <h1>Something went wrong</h1>
          <p>{this.state.error?.message}</p>
          <button 
            onClick={() => window.location.reload()}
            style={{
              marginTop: "10px",
              padding: "10px 20px",
              backgroundColor: "#6d28d9",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Reload App
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Try to render the app
let renderStarted = false;

const renderApp = async () => {
  try {
    console.log("Starting app render...");
    const rootElement = document.getElementById("root");
    if (!rootElement) {
      throw new Error("Root element not found");
    }

    // Clear loading message
    rootElement.innerHTML = '';

    const root = createRoot(rootElement);
    
    console.log("Root created, rendering app...");
    renderStarted = true;
    
    // Render the full app with error boundary
    root.render(
      <ErrorBoundary>
        <ThemeProvider attribute="class" defaultTheme="light">
          <App />
        </ThemeProvider>
      </ErrorBoundary>
    );
    
    console.log("App rendered successfully");
  } catch (error) {
    console.error("Failed to render app:", error);
    const rootElement = document.getElementById("root");
    if (rootElement) {
      rootElement.innerHTML = `
        <div style="padding: 20px; font-family: system-ui; text-align: center; color: #dc2626;">
          <h1>Failed to Load App</h1>
          <p><strong>Error:</strong> ${error instanceof Error ? error.message : String(error)}</p>
          <p style="margin-top: 10px; font-size: 14px; color: #666;">
            Check the browser console for more details.
          </p>
          <button 
            onclick="window.location.reload()" 
            style="margin-top: 10px; padding: 10px 20px; background: #6d28d9; color: white; border: none; border-radius: 8px; cursor: pointer;"
          >
            Reload
          </button>
        </div>
      `;
    }
  }
};

// Start rendering
renderApp().catch((error) => {
  console.error("Unhandled error in renderApp:", error);
  const rootElement = document.getElementById("root");
  if (rootElement && !renderStarted) {
    rootElement.innerHTML = `
      <div style="padding: 20px; font-family: system-ui; text-align: center; color: #dc2626;">
        <h1>Failed to Load App</h1>
        <p><strong>Error:</strong> ${error instanceof Error ? error.message : String(error)}</p>
        <p style="margin-top: 10px; font-size: 14px; color: #666;">
          This might be a module loading error. Check the browser console.
        </p>
      </div>
    `;
  }
});
  