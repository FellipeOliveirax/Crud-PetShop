const servicoRepository = require('../repositories/servicoRepository');

module.exports = {
    async create(data) {
        return await servicoRepository.create(data);
    },

    async findAll() {
        return await servicoRepository.findAll();
    },

    async findById(id) {
        return await servicoRepository.findById(id);
    },

    async findByNome(nome) {
        return await servicoRepository.findByNome(nome);
    },

    async update(id, data) {
        return await servicoRepository.update(id, data);
    },

    async inactivate(id) {
        return await servicoRepository.inactivate(id);
    }
};