import { createRoot } from 'react-dom/client';
import './styles/global.scss';
import App from './app/App.tsx';

const rootElement = document.getElementById('root');
if (!rootElement) {
    throw new Error('Failed to find the root element');
}

createRoot(rootElement).render(<App />);
