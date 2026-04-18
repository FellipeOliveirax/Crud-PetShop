const atendimentoService = require('../services/atendimentoService');
const petService = require('../services/petService');
const servicoService = require('../services/servicoService');
const veterinarioService = require('../services/veterinarioService');

module.exports = {
    async create(req, res) {
        try {
            const { pet_id, servico_id, veterinario_id, data, preco_final } = req.body;

            if (!pet_id || !servico_id || !veterinario_id || !data || preco_final === undefined) {
                return res.status(400).json({
                    message: 'pet_id, servico_id, veterinario_id, data e preco_final são obrigatórios.'
                });
            }

            const pet = await petService.findById(Number(pet_id));
            if (!pet || pet.status !== 1) {
                return res.status(400).json({
                    message: 'Pet inválido ou inativo.'
                });
            }

            const servico = await servicoService.findById(Number(servico_id));
            if (!servico || servico.status !== 1) {
                return res.status(400).json({
                    message: 'Serviço inválido ou inativo.'
                });
            }

            const veterinario = await veterinarioService.findById(Number(veterinario_id));
            if (!veterinario || veterinario.status !== 1) {
                return res.status(400).json({
                    message: 'Veterinário inválido ou inativo.'
                });
            }

            if (Number(preco_final) < Number(servico.preco_base)) {
                return res.status(400).json({
                    message: 'preco_final não pode ser menor que o preco_base do serviço.'
                });
            }

            const dataAtendimento = new Date(data);
            const agora = new Date();

            if (dataAtendimento < agora) {
                return res.status(400).json({
                    message: 'Data do atendimento não pode estar no passado para agendamento.'
                });
            }

            const duplicado = await atendimentoService.findDuplicate(
                Number(pet_id),
                Number(servico_id),
                data
            );

            if (duplicado) {
                return res.status(400).json({
                    message: 'Não pode existir duplicidade de mesmo pet, mesmo serviço e mesma data.'
                });
            }

            const atendimento = await atendimentoService.create({
                pet_id: Number(pet_id),
                servico_id: Number(servico_id),
                veterinario_id: Number(veterinario_id),
                data: dataAtendimento,
                preco_final: Number(preco_final),
                status: 'AGENDADA'
            });

            return res.status(200).json({
                message: 'Atendimento criado com sucesso.',
                data: atendimento
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao criar atendimento.',
                error: error.message
            });
        }
    },

    async findAll(req, res) {
        try {
            const atendimentos = await atendimentoService.findAll();

            return res.status(200).json({
                message: 'Atendimentos listados com sucesso.',
                data: atendimentos
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao listar atendimentos.',
                error: error.message
            });
        }
    },

    async findById(req, res) {
        try {
            const id = Number(req.params.id);
            const atendimento = await atendimentoService.findById(id);

            if (!atendimento) {
                return res.status(400).json({
                    message: 'Atendimento não encontrado.'
                });
            }

            return res.status(200).json({
                message: 'Atendimento encontrado com sucesso.',
                data: atendimento
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao buscar atendimento.',
                error: error.message
            });
        }
    },

    async update(req, res) {
        try {
            const id = Number(req.params.id);

             const {
            pet_id,
            servico_id,
            veterinario_id,
            data: dataAtendimento,
            preco_final,
            status
        } = req.body;

        const atendimentoAtual = await atendimentoService.findById(id);

        if (!atendimentoAtual) {
            return res.status(400).json({
                message: "Atendimento não encontrado"
            });
        }

        const pet = await petService.findById(Number(pet_id));
        if (!pet || pet.status === 0) {
            return res.status(400).json({
                message: "Pet inválido ou inativo"
            });
        }

       
        const servico = await servicoService.findById(Number(servico_id));
        if (!servico || servico.status === 0) {
            return res.status(400).json({
                message: "Serviço inválido ou inativo"
            });
        }

     
        const veterinario = await veterinarioService.findById(Number(veterinario_id));
        if (!veterinario || veterinario.status === 0) {
            return res.status(400).json({
                message: "Veterinário inválido ou inativo"
            });
        }

        
        if (Number(preco_final) < Number(servico.preco_base)) {
            return res.status(400).json({
                message: "Preço final não pode ser menor que o preço base do serviço"
            });
        }

     
        if (dataAtendimento) {
            const hoje = new Date();
            const dataInformada = new Date(dataAtendimento);

            if (dataInformada < hoje) {
                return res.status(400).json({
                    message: "Data do atendimento não pode estar no passado"
                });
            }
        }

        
        const duplicado = await atendimentoService.findDuplicate({
            pet_id: Number(pet_id),
            servico_id: Number(servico_id),
            data: dataAtendimento
        });

        if (duplicado && duplicado.id !== id) {
            return res.status(400).json({
                message: "Já existe um atendimento com esse pet, serviço e data"
            });
        }

            const updated = await atendimentoService.update(id, {
                pet_id: Number(pet_id),
                servico_id: Number(servico_id),
                veterinario_id: Number(veterinario_id),
                data: dataAtendimento,
                preco_final: Number(preco_final),
                status: status ?? atendimentoAtual.status
            });

            return res.status(200).json({
                message: 'Atendimento atualizado com sucesso.',
                data: updated
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao atualizar atendimento.',
                error: error.message
            });
        }
    },

    async delete(req, res) {
        try {
            const id = Number(req.params.id);

            const atendimento = await atendimentoService.findById(id);
            if (!atendimento) {
                return res.status(400).json({
                    message: 'Atendimento não encontrado.'
                });
            }

            await atendimentoService.delete(id);

            return res.status(200).json({
                message: 'Atendimento deletado com sucesso.'
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao deletar atendimento.',
                error: error.message
            });
        }
    }
};