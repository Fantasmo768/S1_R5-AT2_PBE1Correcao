const express = require('express');
const app = express();
const fs = require('fs');
const PORT = 8081;

app.use(express.json());

//Rota post das notas
app.post("/alunos/nota", (req, res) => {

    try {

        //Constantes dos dados que serão enviados no corpo
        const { nome, notas } = req.body;

        //Checagem se nota é uma array
        if (!Array.isArray(notas)) {
            return res.status(400).json({ message: "Suas notas não são uma array" })
        }

        //Checagem se não existir notas ou o nome
        if (!nome || !notas || notas.length == 0) {
            return res.status(400).json({ message: "Você não inseriu as notas ou o nome" })
        }

        //Variável da soma utilizando reduce
        let soma = notas.reduce((somaNota, notaAtual) => {
            if (isNaN(notaAtual) || notaAtual < 0 || notaAtual > 10) { //Checagem de valores corretos
                return res.status(400).json({ message: "Alguma nota não é um número ou é negativa ou é maior que 10" })
            }
            return somaNota + notaAtual;
        }, 0)


        //Checagem se nome é número
        if (!isNaN(nome)) {
            return res.status(400).json({ message: "Seu nome não pode ser um número" })
        }

        //Fazendo a média e checando se o aluno foi aprovado ou reprovado
        media = soma / notas.length;
        if (media > 6) {
            return res.status(200).json({ message: `A média do aluno ${nome} é ${media}, aprovado` });
        } else {
            return res.status(200).json({ message: `A média do aluno ${nome} é ${media}, reprovado` });
        }
    } catch (error) { //Catch error
        console.error(error);
        return res.status(500).json({ message: `Erro interno do servidor ${error}` })
    }

})

//Abrindo servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em https://localhost:${PORT}`)
})