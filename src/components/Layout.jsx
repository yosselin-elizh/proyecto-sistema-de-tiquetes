import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Ticket,
    Users,
    Building2,
    LogOut,
    Menu,
    X,
    ChevronLeft,
    Bell,
    Settings,
    User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const menuItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/tickets', icon: Ticket, label: 'Tickets' },
        { path: '/usuarios', icon: Users, label: 'Usuarios' },
        { path: '/areas', icon: Building2, label: 'Áreas' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Sidebar Desktop */}
            <aside
                className={`
          fixed top-0 left-0 h-full bg-gradient-to-b from-gray-900 to-gray-800 text-white
          transition-all duration-300 z-40 hidden md:block
          ${sidebarOpen ? 'w-64' : 'w-20'}
        `}
            >
                {/* Logo y Toggle */}
                <div className="flex items-center justify-between p-4 border-b border-gray-700">
                    {sidebarOpen && (
                        <h1 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                            Mesa de Ayuda
                        </h1>
                    )}
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 rounded-lg hover:bg-gray-700 transition-colors ml-auto"
                    >
                        {sidebarOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Perfil de Usuario */}
                <div className="p-4 border-b border-gray-700">
                    <div className="flex items-center space-x-3">
                        <img
                            src={user?.avatar}
                            alt={user?.nombre}
                            className="w-10 h-10 rounded-full ring-2 ring-primary-500"
                        />
                        {sidebarOpen && (
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{user?.nombre}</p>
                                <p className="text-xs text-gray-400 truncate">{user?.rol}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Menú de Navegación */}
                <nav className="p-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`
                flex items-center space-x-3 px-4 py-3 rounded-lg
                transition-all duration-200
                ${isActive(item.path)
                                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/50'
                                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                }
              `}
                        >
                            <item.icon size={20} />
                            {sidebarOpen && <span className="font-medium">{item.label}</span>}
                        </Link>
                    ))}
                </nav>

                {/* Logout Button */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
                    <button
                        onClick={handleLogout}
                        className="flex items-center space-x-3 px-4 py-3 rounded-lg w-full
                     text-gray-300 hover:bg-red-600 hover:text-white transition-all duration-200"
                    >
                        <LogOut size={20} />
                        {sidebarOpen && <span className="font-medium">Cerrar Sesión</span>}
                    </button>
                </div>
            </aside>

            {/* Sidebar Mobile */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 md:hidden">
                    <div
                        className="fixed inset-0 bg-black bg-opacity-50"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                    <aside className="fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white">
                        <div className="flex items-center justify-between p-4 border-b border-gray-700">
                            <h1 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                                Mesa de Ayuda
                            </h1>
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-2 rounded-lg hover:bg-gray-700"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-4 border-b border-gray-700">
                            <div className="flex items-center space-x-3">
                                <img
                                    src={user?.avatar}
                                    alt={user?.nombre}
                                    className="w-10 h-10 rounded-full ring-2 ring-primary-500"
                                />
                                <div>
                                    <p className="text-sm font-medium">{user?.nombre}</p>
                                    <p className="text-xs text-gray-400">{user?.rol}</p>
                                </div>
                            </div>
                        </div>

                        <nav className="p-4 space-y-2">
                            {menuItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`
                    flex items-center space-x-3 px-4 py-3 rounded-lg
                    transition-all duration-200
                    ${isActive(item.path)
                                            ? 'bg-primary-600 text-white shadow-lg'
                                            : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                        }
                  `}
                                >
                                    <item.icon size={20} />
                                    <span className="font-medium">{item.label}</span>
                                </Link>
                            ))}
                        </nav>

                        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
                            <button
                                onClick={handleLogout}
                                className="flex items-center space-x-3 px-4 py-3 rounded-lg w-full
                         text-gray-300 hover:bg-red-600 hover:text-white transition-all"
                            >
                                <LogOut size={20} />
                                <span className="font-medium">Cerrar Sesión</span>
                            </button>
                        </div>
                    </aside>
                </div>
            )}

            {/* Main Content */}
            <div
                className={`
          transition-all duration-300
          ${sidebarOpen ? 'md:ml-64' : 'md:ml-20'}
        `}
            >
                {/* Header */}
                <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
                    <div className="flex items-center justify-between px-4 py-4">
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="p-2 rounded-lg hover:bg-gray-100 md:hidden"
                        >
                            <Menu size={24} />
                        </button>

                        <div className="flex-1 max-w-2xl mx-4 hidden md:block">
                            <input
                                type="search"
                                placeholder="Buscar tickets, usuarios..."
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>

                        <div className="flex items-center space-x-4">
                            <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                                <Bell size={20} className="text-gray-600" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>
                            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                                <Settings size={20} className="text-gray-600" />
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-6">
                    <div className="animate-fade-in">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
