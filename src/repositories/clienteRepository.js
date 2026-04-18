const prisma = require('../../prisma/client');

module.exports = {
    async create(data) {
        return await prisma.cliente.create({
            data
        });
    },

    async findAll() {
        return await prisma.cliente.findMany({
            where: {
                status: 1
            },
            orderBy: {
                id: 'asc'
            }
        });
    },

    async findById(id) {
        return await prisma.cliente.findUnique({
            where: { id }
        });
    },

    async findByEmail(email) {
        return await prisma.cliente.findUnique({
            where: { email }
        });
    },

    async update(id, data) {
        return await prisma.cliente.update({
            where: { id },
            data
        });
    },

    async delete(id) {
       
        return await prisma.cliente.delete({
            where: { id }
        });
    },

    async countPetsByCliente(id) {
        return await prisma.pet.count({
            where: {
                cliente_id: id,
                status: 1
            }
        });
    }
};