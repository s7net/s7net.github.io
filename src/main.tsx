import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

const root = document.getElementById("root")!;

// The build fills #root on these two pages. Other addresses may get the home page's file, but show something else.
if (root.hasChildNodes() && ["/", "/fa/"].includes(window.location.pathname)) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
