const atendimentoRepository = require('../repositories/atendimentoRepository');

module.exports = {
    async create(data) {
        return await atendimentoRepository.create(data);
    },

    async findAll() {
        return await atendimentoRepository.findAll();
    },

    async findById(id) {
        return await atendimentoRepository.findById(id);
    },

    async update(id, data) {
        return await atendimentoRepository.update(id, data);
    },

    async findDuplicate({ pet_id, servico_id, data }) {
        return await atendimentoRepository.findFirst({
            pet_id,
            servico_id,
            data
        });
    },

    async cancelFutureByVeterinario(veterinario_id) {
        return await atendimentoRepository.cancelFutureByVeterinario(veterinario_id);
    },

    async delete(id) {
        return await atendimentoRepository.delete(id);
    }
};