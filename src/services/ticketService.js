// Servicio de Tickets con datos simulados
// En producción, esto haría llamadas reales a la API

const mockTickets = [
    {
        id: 1,
        titulo: 'Error en sistema de facturación',
        descripcion: 'El sistema no permite generar facturas desde esta mañana',
        estado: 'Abierto',
        prioridad: 'Alta',
        categoria: 'Sistema',
        solicitante: 'Carlos Ramírez',
        asignadoA: 'Juan Pérez',
        fechaCreacion: '2024-01-15T10:30:00',
        fechaActualizacion: '2024-01-15T10:30:00',
    },
    {
        id: 2,
        titulo: 'Solicitud de acceso a carpeta compartida',
        descripcion: 'Necesito acceso a la carpeta de Recursos Humanos',
        estado: 'En Proceso',
        prioridad: 'Media',
        categoria: 'Accesos',
        solicitante: 'Ana Martínez',
        asignadoA: 'Juan Pérez',
        fechaCreacion: '2024-01-14T14:20:00',
        fechaActualizacion: '2024-01-15T09:15:00',
    },
    {
        id: 3,
        titulo: 'Computadora no enciende',
        descripcion: 'La computadora del escritorio 5 no enciende desde ayer',
        estado: 'Cerrado',
        prioridad: 'Alta',
        categoria: 'Hardware',
        solicitante: 'Luis Torres',
        asignadoA: 'María González',
        fechaCreacion: '2024-01-13T08:00:00',
        fechaActualizacion: '2024-01-14T16:30:00',
        fechaCierre: '2024-01-14T16:30:00',
        solucion: 'Se reemplazó la fuente de poder',
    },
    {
        id: 4,
        titulo: 'Instalación de software de diseño',
        descripcion: 'Requiero instalación de Adobe Creative Suite',
        estado: 'Abierto',
        prioridad: 'Baja',
        categoria: 'Software',
        solicitante: 'Patricia Gómez',
        asignadoA: null,
        fechaCreacion: '2024-01-15T11:45:00',
        fechaActualizacion: '2024-01-15T11:45:00',
    },
    {
        id: 5,
        titulo: 'Problema con correo electrónico',
        descripcion: 'No puedo enviar correos, recibo error de autenticación',
        estado: 'En Proceso',
        prioridad: 'Alta',
        categoria: 'Email',
        solicitante: 'Roberto Silva',
        asignadoA: 'Juan Pérez',
        fechaCreacion: '2024-01-15T09:00:00',
        fechaActualizacion: '2024-01-15T10:00:00',
    },
];

let ticketIdCounter = 6;

export const ticketService = {
    // Obtener todos los tickets
    getAllTickets: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ data: mockTickets });
            }, 500);
        });
    },

    // Obtener un ticket por ID
    getTicketById: async (id) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const ticket = mockTickets.find(t => t.id === parseInt(id));
                if (ticket) {
                    resolve({ data: ticket });
                } else {
                    reject({ message: 'Ticket no encontrado' });
                }
            }, 300);
        });
    },

    // Crear un nuevo ticket
    createTicket: async (ticketData) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newTicket = {
                    id: ticketIdCounter++,
                    ...ticketData,
                    estado: 'Abierto',
                    fechaCreacion: new Date().toISOString(),
                    fechaActualizacion: new Date().toISOString(),
                };
                mockTickets.unshift(newTicket);
                resolve({ data: newTicket });
            }, 500);
        });
    },

    // Actualizar un ticket
    updateTicket: async (id, ticketData) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const index = mockTickets.findIndex(t => t.id === parseInt(id));
                if (index !== -1) {
                    mockTickets[index] = {
                        ...mockTickets[index],
                        ...ticketData,
                        fechaActualizacion: new Date().toISOString(),
                    };
                    resolve({ data: mockTickets[index] });
                } else {
                    reject({ message: 'Ticket no encontrado' });
                }
            }, 500);
        });
    },

    // Eliminar un ticket
    deleteTicket: async (id) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const index = mockTickets.findIndex(t => t.id === parseInt(id));
                if (index !== -1) {
                    mockTickets.splice(index, 1);
                    resolve({ message: 'Ticket eliminado exitosamente' });
                } else {
                    reject({ message: 'Ticket no encontrado' });
                }
            }, 300);
        });
    },

    // Obtener estadísticas
    getStats: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const stats = {
                    abiertos: mockTickets.filter(t => t.estado === 'Abierto').length,
                    enProceso: mockTickets.filter(t => t.estado === 'En Proceso').length,
                    cerrados: mockTickets.filter(t => t.estado === 'Cerrado').length,
                    total: mockTickets.length,
                    prioridadAlta: mockTickets.filter(t => t.prioridad === 'Alta').length,
                };
                resolve({ data: stats });
            }, 300);
        });
    },
};

export default ticketService;
