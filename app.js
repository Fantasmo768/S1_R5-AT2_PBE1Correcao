const express = require('express');
const app = express();
const fs = require('fs');
const PORT = 8081;

app.use(express.json());

//Rota post da soma
app.post("/soma", (req, res) => {

    try {
        const { numeros } = req.body; //Constante do que será enviado no corpo

        //Checagem para ver se é uma array
        if (!Array.isArray(numeros)) {
            return res.status(400).json({ message: "O número não é uma array" })
        }

        //Checagem para ver se os números existem
        if (!numeros || numeros.length == 0) {
            return res.status(400).json({ messaeg: "Você não inseriu os números" })
        }

        //Realizando a soma utilizando reduce
        soma = numeros.reduce((somaNumero, numeroAtual) => {
            if (isNaN(numeroAtual)) { //Se algum dos números não for um número ele não realiza o cálculo
                return res.status(400).json({ message: "Algum dos seus número não é um número" });
            }
            return somaNumero + numeroAtual; //Fazendo a soma
        }, 0);

        return res.status(200).json({ message: `A soma dos números é ${soma}` });
    } catch (error) { //Capturando erros
        console.error(error);
        return res.status(500).json({ message: `Erro interno do servidor ${error}` });
    }
})

//Abrindo servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em https://localhost:${PORT}`)
})