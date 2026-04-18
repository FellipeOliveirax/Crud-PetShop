const prisma = require('../../prisma/client');

module.exports = {
    async create(data) {
        return await prisma.pet.create({
            data
        });
    },

    async findAll() {
        return await prisma.pet.findMany({
            where: {
                status: 1
            },
            orderBy: {
                id: 'asc'
            },
            include: {
                cliente: true
            }
        });
    },

    async findById(id) {
        return await prisma.pet.findUnique({
            where: { id },
            include: {
                cliente: true
            }
        });
    },

    async findByClienteId(cliente_id) {
        return await prisma.pet.findMany({
            where: {
                cliente_id,
                status: 1
            }
        });
    },

    async update(id, data) {
        return await prisma.pet.update({
            where: { id },
            data
        });
    },

    async inactivate(id) {
        return await prisma.pet.update({
            where: { id },
            data: {
                status: 0
            }
        });
    }
};