import { createRoot } from 'react-dom/client';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
    <HelmetProvider>
        <Helmet>
            <title>ZibZib Brechó</title>
            <meta
                name="description"
                content="Roupas customizadas por ZibZib Brechó"
            />
        </Helmet>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </HelmetProvider>,
);
