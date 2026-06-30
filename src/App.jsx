import { Routes, Route } from 'react-router-dom';
import RoupasCustomPage from './pages/RoupasCustom';
import Layout from './pages/Layout';
import RoupasPage from './pages/Roupas';
import AcessoriosPage from './pages/Acessorios';
import HomePage from './pages/Home';

export default function App() {
    return (
        <>
            <Routes>
                <Route element={<Layout />}>
                    <Route
                        path="/"
                        element={<HomePage />}
                    />
                    <Route
                        path="/roupas_customizadas"
                        element={<RoupasCustomPage />}
                    />
                    <Route
                        path="/roupas"
                        element={<RoupasPage />}
                    />
                    <Route
                        path="/acessorios"
                        element={<AcessoriosPage />}
                    />
                </Route>
                <Route
                    path="*"
                    element={<h1>Page Not Found</h1>}
                />
            </Routes>
        </>
    );
}
