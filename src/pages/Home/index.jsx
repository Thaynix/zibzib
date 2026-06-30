import { Link } from 'react-router-dom';

export default function HomePage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl font-bold mb-4">Bem-vindo ao ZibZib!</h1>
            <p className="text-lg ">
                Acesse nossas seções de cuidados com acessórios e roupas.
            </p>
            <Link
                to="/acessorios"
                className="mt-4 text-blue-500 hover:underline"
            >
                Ver Acessórios
            </Link>
            <Link
                to="/roupas"
                className="mt-4 text-blue-500 hover:underline"
            >
                Ver Roupas
            </Link>
            <Link
                to="/roupas_customizadas"
                className="mt-4 text-blue-500 hover:underline"
            >
                Ver Roupas Customizadas
            </Link>
        </div>
    );
}
