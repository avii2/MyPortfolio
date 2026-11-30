import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import './styles.css'

const root = document.getElementById('root')
if (!root) throw new Error('Portfolio root element is missing.')

if (import.meta.env.PROD && root.firstElementChild) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
