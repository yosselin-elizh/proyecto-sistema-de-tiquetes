import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';

const NotFound = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 flex items-center justify-center p-4">
            <div className="text-center">
                <div className="mb-8">
                    <h1 className="text-9xl font-bold text-white mb-4">404</h1>
                    <h2 className="text-3xl font-bold text-white mb-2">Página no encontrada</h2>
                    <p className="text-primary-100 text-lg">
                        Lo sentimos, la página que buscas no existe.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/dashboard">
                        <Button variant="primary" className="flex items-center space-x-2">
                            <Home size={20} />
                            <span>Ir al Dashboard</span>
                        </Button>
                    </Link>
                    <Button
                        variant="outline"
                        onClick={() => window.history.back()}
                        className="flex items-center space-x-2 bg-white"
                    >
                        <ArrowLeft size={20} />
                        <span>Volver atrás</span>
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
