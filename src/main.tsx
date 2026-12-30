import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

const root = document.getElementById("root")!;

// The build fills #root with the home page. Other addresses get the same file, but show something else.
if (root.hasChildNodes() && window.location.pathname === "/") hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
