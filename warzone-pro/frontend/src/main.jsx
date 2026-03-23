import { createRoot } from 'react-dom/client'
import 'leaflet/dist/leaflet.css'
import './index.css'
import App from './App.jsx'

// Add a global error listener for React rendering issues
window.addEventListener('error', (event) => {
  console.error("Global Error Caught:", event.error);
  // Optional: Write to DOM if it's completely broken
  const root = document.getElementById('root');
  if (root) {
     root.innerHTML = `<div style="color: red; padding: 20px; background: #000;">
       <h1>CRITICAL ERROR</h1>
       <p>${event.message}</p>
       <pre>${event.error?.stack}</pre>
     </div>`;
  }
});

const container = document.getElementById('root');
if (container) {
  // Clear any existing HTML (like the loading message) before rendering
  container.innerHTML = ''; 
  const root = createRoot(container);
  root.render(
      <App />
  );
} else {
  console.error("Root element not found");
}
