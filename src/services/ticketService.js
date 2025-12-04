// Servicio de Tickets con datos simulados y persistencia en localStorage
// En producción, esto haría llamadas reales a la API

import { areaService } from './areaService';

const STORAGE_KEY = 'helpdesk_tickets';
const COUNTER_KEY = 'helpdesk_ticket_counter';

// Datos iniciales por defecto
const defaultTickets = [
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

// Función para cargar tickets desde localStorage
const loadTicketsFromStorage = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : defaultTickets;
    } catch (error) {
        console.error('Error cargando tickets desde localStorage:', error);
        return defaultTickets;
    }
};

// Función para guardar tickets en localStorage
const saveTicketsToStorage = (tickets) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    } catch (error) {
        console.error('Error guardando tickets en localStorage:', error);
    }
};

// Función para obtener el contador de IDs
const getTicketCounter = () => {
    try {
        const stored = localStorage.getItem(COUNTER_KEY);
        return stored ? parseInt(stored) : 6;
    } catch (error) {
        return 6;
    }
};

// Función para guardar el contador de IDs
const saveTicketCounter = (counter) => {
    try {
        localStorage.setItem(COUNTER_KEY, counter.toString());
    } catch (error) {
        console.error('Error guardando contador:', error);
    }
};

// Inicializar datos
let mockTickets = loadTicketsFromStorage();
let ticketIdCounter = getTicketCounter();

export const ticketService = {
    // Obtener tickets (activos o eliminados)
    getAllTickets: async (onlyDeleted = false) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Recargar desde localStorage para asegurar datos frescos
                mockTickets = loadTicketsFromStorage();

                let tickets = onlyDeleted
                    ? mockTickets.filter(t => t.eliminado) // Solo eliminados
                    : mockTickets.filter(t => !t.eliminado); // Solo activos

                // Ordenar por fecha de creación descendente (más recientes primero)
                tickets.sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion));

                // Log para depuración
                // console.log(`getAllTickets: ${tickets.length} tickets encontrados (onlyDeleted=${onlyDeleted})`);

                resolve({ data: tickets });
            }, 500);
        });
    },

    // Obtener un ticket por ID
    getTicketById: async (id) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Recargar desde localStorage para asegurar datos frescos
                mockTickets = loadTicketsFromStorage();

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
        return new Promise(async (resolve) => {
            setTimeout(async () => {
                // Recargar para asegurar que tenemos la última versión y no sobrescribir
                mockTickets = loadTicketsFromStorage();
                ticketIdCounter = getTicketCounter(); // También actualizar el contador

                // Si se asignó un área, obtener el responsable y nombre
                let asignadoA = ticketData.asignadoA || null;
                let nombreArea = null;

                if (ticketData.areaAsignada && ticketData.areaAsignada !== '') {
                    // Obtener el responsable directamente
                    const responsable = areaService.getAreaResponsable(ticketData.areaAsignada);
                    asignadoA = responsable;

                    // Obtener el nombre del área
                    try {
                        const areaData = await areaService.getAllAreas();
                        const area = areaData.data.find(a => a.id === parseInt(ticketData.areaAsignada));
                        if (area) {
                            nombreArea = area.nombre;
                        }
                    } catch (error) {
                        console.error('Error obteniendo área:', error);
                    }
                }

                const newTicket = {
                    id: ticketIdCounter++,
                    ...ticketData,
                    asignadoA: asignadoA,
                    areaAsignada: nombreArea, // Guardar el nombre del área
                    estado: 'Abierto',
                    eliminado: false, // Nuevo campo para soft delete
                    fechaCreacion: new Date().toISOString(),
                    fechaActualizacion: new Date().toISOString(),
                };
                mockTickets.unshift(newTicket);
                saveTicketsToStorage(mockTickets);
                saveTicketCounter(ticketIdCounter);
                resolve({ data: newTicket });
            }, 500);
        });
    },

    // Actualizar un ticket
    updateTicket: async (id, ticketData) => {
        console.log(`updateTicket llamado para ID ${id}`, ticketData);
        return new Promise(async (resolve, reject) => {
            setTimeout(async () => {
                // Recargar para asegurar que tenemos la última versión
                mockTickets = loadTicketsFromStorage();

                const index = mockTickets.findIndex(t => t.id === parseInt(id));
                if (index !== -1) {
                    const currentTicket = mockTickets[index];
                    console.log('Ticket actual antes de update:', currentTicket);

                    let updatedData = { ...ticketData };

                    // Si se cambió el área, actualizar el responsable y nombre
                    if (ticketData.areaAsignada && ticketData.areaAsignada !== '') {
                        // Si es un ID (número), convertir a nombre
                        if (!isNaN(ticketData.areaAsignada)) {
                            const responsable = areaService.getAreaResponsable(ticketData.areaAsignada);
                            updatedData.asignadoA = responsable;

                            // Obtener el nombre del área
                            try {
                                const areaData = await areaService.getAllAreas();
                                const area = areaData.data.find(a => a.id === parseInt(ticketData.areaAsignada));
                                if (area) {
                                    updatedData.areaAsignada = area.nombre;
                                }
                            } catch (error) {
                                console.error('Error obteniendo área:', error);
                            }
                        }
                        // Si ya es un nombre, mantenerlo
                    }

                    // Si el ticket se cerró, registrar quién lo resolvió y cuándo
                    if (ticketData.estado === 'Cerrado' && currentTicket.estado !== 'Cerrado') {
                        console.log('Detectado cierre de ticket');
                        updatedData.resuelto = true;
                        // Si no viene asignadoA en el update (porque el rol Área no ve ese campo), usar el actual
                        updatedData.resueltoPor = currentTicket.asignadoA;
                        updatedData.fechaCierre = new Date().toISOString();
                        console.log('Datos de cierre agregados:', {
                            resuelto: true,
                            resueltoPor: updatedData.resueltoPor,
                            fechaCierre: updatedData.fechaCierre
                        });
                    }

                    mockTickets[index] = {
                        ...currentTicket,
                        ...updatedData,
                        fechaActualizacion: new Date().toISOString(),
                    };

                    console.log('Ticket actualizado final:', mockTickets[index]);
                    saveTicketsToStorage(mockTickets);
                    resolve({ data: mockTickets[index] });
                } else {
                    console.error(`Ticket ID ${id} no encontrado`);
                    reject({ message: 'Ticket no encontrado' });
                }
            }, 500);
        });
    },

    // Eliminar un ticket (Soft Delete)
    deleteTicket: async (id) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Recargar para asegurar que tenemos la última versión
                mockTickets = loadTicketsFromStorage();

                const index = mockTickets.findIndex(t => t.id === parseInt(id));
                if (index !== -1) {
                    // Soft delete: marcar como eliminado
                    mockTickets[index] = {
                        ...mockTickets[index],
                        eliminado: true,
                        fechaEliminacion: new Date().toISOString()
                    };
                    saveTicketsToStorage(mockTickets);
                    resolve({ message: 'Ticket movido a la papelera' });
                } else {
                    reject({ message: 'Ticket no encontrado' });
                }
            }, 300);
        });
    },

    // Restaurar un ticket eliminado
    restoreTicket: async (id) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const index = mockTickets.findIndex(t => t.id === parseInt(id));
                if (index !== -1) {
                    mockTickets[index] = {
                        ...mockTickets[index],
                        eliminado: false,
                        fechaEliminacion: null
                    };
                    saveTicketsToStorage(mockTickets);
                    resolve({ message: 'Ticket restaurado exitosamente' });
                } else {
                    reject({ message: 'Ticket no encontrado' });
                }
            }, 300);
        });
    },

    // Obtener estadísticas (excluyendo eliminados)
    getStats: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const activeTickets = mockTickets.filter(t => !t.eliminado);
                const stats = {
                    abiertos: activeTickets.filter(t => t.estado === 'Abierto').length,
                    enProceso: activeTickets.filter(t => t.estado === 'En Proceso').length,
                    cerrados: activeTickets.filter(t => t.estado === 'Cerrado').length,
                    total: activeTickets.length,
                    prioridadAlta: activeTickets.filter(t => t.prioridad === 'Alta').length,
                };
                resolve({ data: stats });
            }, 300);
        });
    },
};

export default ticketService;
