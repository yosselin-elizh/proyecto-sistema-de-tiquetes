// Servicio de Áreas con datos simulados
// En producción, esto haría llamadas reales a la API

const areas = [
    {
        id: 1,
        nombre: 'Tecnología de la Información',
        responsable: 'Juan Pérez',
        empleados: 12,
        ticketsAbiertos: 8,
        ticketsCerrados: 45,
        color: 'from-blue-500 to-blue-600',
    },
    {
        id: 2,
        nombre: 'Recursos Humanos',
        responsable: 'María González',
        empleados: 8,
        ticketsAbiertos: 3,
        ticketsCerrados: 28,
        color: 'from-green-500 to-green-600',
    },
    {
        id: 3,
        nombre: 'Finanzas',
        responsable: 'Carlos Ramírez',
        empleados: 10,
        ticketsAbiertos: 5,
        ticketsCerrados: 32,
        color: 'from-purple-500 to-purple-600',
    },
    {
        id: 4,
        nombre: 'Marketing',
        responsable: 'Ana Martínez',
        empleados: 15,
        ticketsAbiertos: 6,
        ticketsCerrados: 41,
        color: 'from-pink-500 to-pink-600',
    },
    {
        id: 5,
        nombre: 'Operaciones',
        responsable: 'Luis Torres',
        empleados: 20,
        ticketsAbiertos: 10,
        ticketsCerrados: 67,
        color: 'from-orange-500 to-orange-600',
    },
    {
        id: 6,
        nombre: 'Ventas',
        responsable: 'Patricia Gómez',
        empleados: 18,
        ticketsAbiertos: 7,
        ticketsCerrados: 53,
        color: 'from-indigo-500 to-indigo-600',
    },
];

export const areaService = {
    // Obtener todas las áreas
    getAllAreas: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ data: areas });
            }, 300);
        });
    },

    // Obtener un área por ID
    getAreaById: async (id) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const area = areas.find(a => a.id === parseInt(id));
                if (area) {
                    resolve({ data: area });
                } else {
                    reject({ message: 'Área no encontrada' });
                }
            }, 300);
        });
    },

    // Obtener el responsable de un área
    getAreaResponsable: (areaId) => {
        const area = areas.find(a => a.id === parseInt(areaId));
        return area ? area.responsable : null;
    },

    // Obtener el responsable de un área por nombre
    getAreaResponsableByName: (nombreArea) => {
        const area = areas.find(a => a.nombre === nombreArea);
        return area ? area.responsable : null;
    },
};

export default areaService;
