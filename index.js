import express from 'express';
import { prisma } from './src/db.js';

const app = express()
app.use(express.json())

app.get('/', async function (req, res) {

    try {
        const users = await prisma.veiculo.findMany()
        res.json(users)
    }
    catch (error) {
        console.log(error)
    }

})

app.get('/:id', async (req, res) => {
    const veiculoId = req.params.id

    const veiculo = await prisma.veiculo.findUnique({
        where: {
            id: veiculoId
        }
    })

    console.log(veiculoId)
    res.json(veiculo)
})

app.post('/cadastrar', async (req, res) => {
    const { marca, modelo } = req.body

    if(!modelo) {
        res.json({mensagem: "O campo modelo é obrigatório"})
        return
    }

    const veiculo = await prisma.veiculo.create({
        data: {
            modelo: modelo,
            marca
        }
    })

    res.json(veiculo)
})

app.put('/:id', async (req, res) => {
    const {id} = req.params
    const {modelo, marca} = req.body

    if(!modelo)
    {
        res.json({mensagem: "O campo modelo é obrigatório"})
        return
    }

    const veiculo = await prisma.veiculo.update({
        where: {
            id: id
        },
        data: {
            modelo: modelo, 
            marca: marca
        }
    })

    res.json(veiculo)

})

app.delete('/:id', async (req, res) => {
    const {id} = req.params

    const veiculo = await prisma.veiculo.delete({
        where: {
            id: id
        }
    })

    res.json({
        mensagem: "Veículo deletado com sucesso!",
        veiculo
    })
})

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000')
})
