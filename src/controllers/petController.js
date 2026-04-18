const petService = require('../services/petService');
const clienteService = require('../services/clienteService');

module.exports = {
    async create(req, res) {
        try {
            const {
                nome,
                especie,
                raca,
                data_nasc,
                sexo,
                cliente_id,
                status
            } = req.body;

            
            if (!nome || !cliente_id) {
                return res.status(400).json({
                    message: 'Nome e cliente_id são obrigatórios.'
                });
            }

           
            const cliente = await clienteService.findById(Number(cliente_id));
            if (!cliente) {
                return res.status(400).json({
                    message: 'Cliente não encontrado.'
                });
            }

            
            const petsDoCliente = await petService.findByClienteId(Number(cliente_id));
            const nomeDuplicado = petsDoCliente.find(p => p.nome.toLowerCase() === nome.toLowerCase());

            if (nomeDuplicado) {
                return res.status(400).json({
                    message: 'Este cliente já possui um pet com esse nome.'
                });
            }

            const pet = await petService.create({
                nome,
                especie,
                raca,
                data_nasc,
                sexo,
                cliente_id: Number(cliente_id),
                status: status ?? 1
            });

            return res.status(200).json({
                message: 'Pet criado com sucesso.',
                data: pet
            });

        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao criar pet.',
                error: error.message
            });
        }
    },

    async findAll(req, res) {
        try {
            const pets = await petService.findAll();

            return res.status(200).json({
                message: 'Pets listados com sucesso.',
                data: pets
            });

        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao listar pets.',
                error: error.message
            });
        }
    },

    async findById(req, res) {
        try {
            const id = Number(req.params.id);
            const pet = await petService.findById(id);

            if (!pet) {
                return res.status(400).json({
                    message: 'Pet não encontrado.'
                });
            }

            return res.status(200).json({
                message: 'Pet encontrado com sucesso.',
                data: pet
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao buscar pet.',
                error: error.message
            });
        }
    },

    async update(req, res) {
        try {
            const id = Number(req.params.id);
            const {
                nome,
                especie,
                raca,
                data_nasc,
                sexo,
                cliente_id,
                status
            } = req.body;

            const petAtual = await petService.findById(id);

            if (!petAtual) {
                return res.status(400).json({
                    message: 'Pet não encontrado.'
                });
            }

           
            const cliente = await clienteService.findById(Number(cliente_id));
            if (!cliente) {
                return res.status(400).json({
                    message: 'Cliente não encontrado.'
                });
            }

            
            const petsDoCliente = await petService.findByClienteId(Number(cliente_id));
            const nomeDuplicado = petsDoCliente.find(
                p => p.nome.toLowerCase() === nome.toLowerCase() && p.id !== id
            );

            if (nomeDuplicado) {
                return res.status(400).json({
                    message: 'Este cliente já possui um pet com esse nome.'
                });
            }

            const updated = await petService.update(id, {
                nome,
                especie,
                raca,
                data_nasc,
                sexo,
                cliente_id: Number(cliente_id),
                status: status ?? petAtual.status
            });

            return res.status(200).json({
                message: 'Pet atualizado com sucesso.',
                data: updated
            });

        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao atualizar pet.',
                error: error.message
            });
        }
    },

    async delete(req, res) {
        try {
            const id = Number(req.params.id);
            const { confirmarCancelamento } = req.body;

            const pet = await petService.findById(id);
            if (!pet) {
                return res.status(400).json({
                    message: 'Pet não encontrado.'
                });
            }

            if (confirmarCancelamento !== true) {
                return res.status(400).json({
                    message: 'O tutor precisa confirmar positivamente o cancelamento para remover o pet da fila.'
                });
            }

            const updated = await petService.inactivate(id);

            return res.status(200).json({
                message: 'Pet inativado com sucesso. Os atendimentos permaneceram no banco.',
                data: updated
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao deletar pet.',
                error: error.message
            });
        }
    }
};