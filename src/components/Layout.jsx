import React, { useState, useEffect } from 'react';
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
import { ticketService } from '../services/ticketService';

const Layout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    // Cargar notificaciones desde tickets reales
    useEffect(() => {
        const loadNotifications = async () => {
            try {
                const response = await ticketService.getAllTickets();
                const tickets = response.data;

                // Generar notificaciones basadas en tickets
                const newNotifications = [];

                // Función auxiliar para calcular tiempo relativo
                const getTimeText = (createdDate) => {
                    const now = new Date();
                    const diffMinutes = Math.floor((now - new Date(createdDate)) / (1000 * 60));

                    if (diffMinutes < 1) return 'Justo ahora';
                    if (diffMinutes < 60) return `Hace ${diffMinutes} minuto${diffMinutes > 1 ? 's' : ''}`;
                    if (diffMinutes < 1440) return `Hace ${Math.floor(diffMinutes / 60)} hora${Math.floor(diffMinutes / 60) > 1 ? 's' : ''}`;
                    return `Hace ${Math.floor(diffMinutes / 1440)} día${Math.floor(diffMinutes / 1440) > 1 ? 's' : ''}`;
                };

                // Lógica diferente según el rol del usuario
                if (user?.rol === 'Jefe de Mesa') {
                    // JEFE DE MESA: Recibe notificaciones de tickets sin asignar o nuevos
                    const unassignedTickets = tickets.filter(t =>
                        (!t.asignadoA || t.asignadoA === '') && t.estado !== 'Cerrado'
                    );

                    unassignedTickets.forEach(ticket => {
                        newNotifications.push({
                            id: `ticket-${ticket.id}`,
                            ticketId: ticket.id,
                            title: 'Ticket sin asignar',
                            message: `${ticket.titulo} - #${ticket.id} (${ticket.prioridad})`,
                            time: getTimeText(ticket.fechaCreacion),
                            read: false,
                            type: 'pending',
                            createdAt: ticket.fechaCreacion,
                            priority: ticket.prioridad
                        });
                    });

                    // También mostrar tickets recién creados (últimas 24 horas)
                    const recentTickets = tickets.filter(t => {
                        const createdDate = new Date(t.fechaCreacion);
                        const now = new Date();
                        const hoursDiff = (now - createdDate) / (1000 * 60 * 60);
                        return hoursDiff < 24 && t.estado === 'Abierto';
                    });

                    recentTickets.forEach(ticket => {
                        // Evitar duplicados
                        if (!newNotifications.find(n => n.ticketId === ticket.id)) {
                            newNotifications.push({
                                id: `ticket-new-${ticket.id}`,
                                ticketId: ticket.id,
                                title: 'Nuevo ticket creado',
                                message: `${ticket.titulo} - #${ticket.id} por ${ticket.solicitante}`,
                                time: getTimeText(ticket.fechaCreacion),
                                read: false,
                                type: 'new',
                                createdAt: ticket.fechaCreacion,
                                priority: ticket.prioridad
                            });
                        }
                    });

                    // Notificaciones de tickets recién cerrados (últimas 24 horas)
                    const recentlyClosed = tickets.filter(t => {
                        if (t.estado !== 'Cerrado' || !t.fechaCierre) return false;
                        const closedDate = new Date(t.fechaCierre);
                        const now = new Date();
                        const hoursDiff = (now - closedDate) / (1000 * 60 * 60);
                        return hoursDiff < 24;
                    });

                    recentlyClosed.forEach(ticket => {
                        newNotifications.push({
                            id: `ticket-resolved-${ticket.id}`,
                            ticketId: ticket.id,
                            title: '✅ Ticket Resuelto',
                            message: `${ticket.titulo} - #${ticket.id} por ${ticket.resueltoPor || ticket.asignadoA || 'Desconocido'}`,
                            time: getTimeText(ticket.fechaCierre),
                            read: false,
                            type: 'resolved',
                            createdAt: ticket.fechaCierre,
                            priority: ticket.prioridad
                        });
                    });

                } else if (user?.rol === 'Área') {
                    // ÁREA: Recibe notificaciones de tickets asignados recientemente
                    const departmentTickets = tickets.filter(t => {
                        if (t.asignadoA !== user?.nombre || t.estado === 'Cerrado') return false;

                        // Solo notificar tickets creados o actualizados en las últimas 24 horas
                        const dateToCheck = t.fechaActualizacion || t.fechaCreacion;
                        const ticketDate = new Date(dateToCheck);
                        const now = new Date();
                        const hoursDiff = (now - ticketDate) / (1000 * 60 * 60);
                        return hoursDiff < 24;
                    });

                    departmentTickets.forEach(ticket => {
                        console.log('Generando notificación para ticket:', ticket.id, 'Asignado a:', ticket.asignadoA);
                        newNotifications.push({
                            id: `ticket-assigned-${ticket.id}`,
                            ticketId: ticket.id,
                            title: '🔔 Nuevo Ticket Asignado',
                            message: `${ticket.titulo} - Asignado a: ${ticket.areaAsignada || 'Tu Área'}`,
                            time: getTimeText(ticket.fechaActualizacion || ticket.fechaCreacion),
                            read: false,
                            type: 'assigned',
                            createdAt: ticket.fechaActualizacion || ticket.fechaCreacion,
                            priority: ticket.prioridad
                        });
                    });
                }

                // Cargar notificaciones leídas desde localStorage
                const storedNotifications = localStorage.getItem(`helpdesk_notifications_read_${user?.email}`);
                const readNotificationIds = storedNotifications ? JSON.parse(storedNotifications) : [];

                // Marcar como leídas las que ya fueron leídas
                newNotifications.forEach(notif => {
                    if (readNotificationIds.includes(notif.id)) {
                        notif.read = true;
                    }
                });

                // Ordenar por prioridad y fecha
                newNotifications.sort((a, b) => {
                    // Primero por prioridad
                    const priorityOrder = { 'Alta': 0, 'Media': 1, 'Baja': 2 };
                    const priorityDiff = (priorityOrder[a.priority] || 3) - (priorityOrder[b.priority] || 3);
                    if (priorityDiff !== 0) return priorityDiff;

                    // Luego por fecha (más recientes primero)
                    return new Date(b.createdAt) - new Date(a.createdAt);
                });

                setNotifications(newNotifications);
            } catch (error) {
                console.error('Error cargando notificaciones:', error);
            }
        };

        loadNotifications();

        // Actualizar notificaciones cada 5 segundos (más rápido para mejor UX)
        const interval = setInterval(loadNotifications, 5000);

        return () => clearInterval(interval);
    }, [user]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = (id) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));

        // Guardar en localStorage con el email del usuario
        const readIds = notifications
            .filter(n => n.read || n.id === id)
            .map(n => n.id);
        localStorage.setItem(`helpdesk_notifications_read_${user?.email}`, JSON.stringify(readIds));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));

        // Guardar en localStorage con el email del usuario
        const readIds = notifications.map(n => n.id);
        localStorage.setItem(`helpdesk_notifications_read_${user?.email}`, JSON.stringify(readIds));
    };

    const handleNotificationClick = (notification) => {
        // Marcar como leída
        markAsRead(notification.id);

        // Cerrar el panel de notificaciones
        setNotificationsOpen(false);

        // Navegar a la página de tickets
        // El usuario podrá buscar y editar el ticket desde allí
        navigate('/tickets');
    };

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
                            {/* Notificaciones */}
                            <div className="relative">
                                <button
                                    onClick={() => setNotificationsOpen(!notificationsOpen)}
                                    className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <Bell size={20} className="text-gray-600" />
                                    {unreadCount > 0 && (
                                        <>
                                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                                                {unreadCount}
                                            </span>
                                        </>
                                    )}
                                </button>

                                {/* Dropdown de Notificaciones */}
                                {notificationsOpen && (
                                    <>
                                        {/* Overlay para cerrar al hacer click fuera */}
                                        <div
                                            className="fixed inset-0 z-40"
                                            onClick={() => setNotificationsOpen(false)}
                                        />

                                        {/* Panel de notificaciones */}
                                        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 animate-fade-in">
                                            {/* Header */}
                                            <div className="flex items-center justify-between p-4 border-b border-gray-200">
                                                <h3 className="font-semibold text-gray-900">Notificaciones</h3>
                                                {unreadCount > 0 && (
                                                    <button
                                                        onClick={markAllAsRead}
                                                        className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                                                    >
                                                        Marcar todas como leídas
                                                    </button>
                                                )}
                                            </div>

                                            {/* Lista de notificaciones */}
                                            <div className="max-h-96 overflow-y-auto">
                                                {notifications.length === 0 ? (
                                                    <div className="p-8 text-center text-gray-500">
                                                        <Bell size={48} className="mx-auto mb-2 text-gray-300" />
                                                        <p>No tienes notificaciones</p>
                                                    </div>
                                                ) : (
                                                    notifications.map((notification) => (
                                                        <div
                                                            key={notification.id}
                                                            onClick={() => handleNotificationClick(notification)}
                                                            className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${!notification.read ? 'bg-primary-50' : ''
                                                                }`}
                                                        >
                                                            <div className="flex items-start space-x-3">
                                                                <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${!notification.read ? 'bg-primary-600' : 'bg-gray-300'
                                                                    }`} />
                                                                <div className="flex-1 min-w-0">
                                                                    <p className={`text-sm font-medium text-gray-900 ${!notification.read ? 'font-semibold' : ''
                                                                        }`}>
                                                                        {notification.title}
                                                                    </p>
                                                                    <p className="text-sm text-gray-600 mt-1">
                                                                        {notification.message}
                                                                    </p>
                                                                    <p className="text-xs text-gray-400 mt-1">
                                                                        {notification.time}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))
                                                )}
                                            </div>

                                            {/* Footer */}
                                            {notifications.length > 0 && (
                                                <div className="p-3 border-t border-gray-200 text-center">
                                                    <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                                                        Ver todas las notificaciones
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>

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
