import { Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function Layout() {
    return (
        <div className="">
            <Helmet>
                <meta
                    property="og:title"
                    content="Título do seu site ou artigo"
                />

                <meta
                    property="og:description"
                    content="Uma descrição chamativa e objetiva sobre o conteúdo da sua página."
                />

                <meta
                    property="og:image"
                    content="http://192.168.6:5174"
                />

                <meta
                    property="og:url"
                    content="http://192.168.6:5174"
                />
            </Helmet>
            <div className="flex flex-col min-h-screen">
                <header></header>
                <main className="flex flex-1 flex-col items-center mx-2">
                    <Outlet />
                </main>
                <footer className="border-t border-cadet-gray text-center py-4 text-sm text-cadet-gray">
                    <p>© 2026 ZibZib Brechó. Todos os direitos reservados.</p>
                </footer>
            </div>
        </div>
    );
}
