const express = require('express');
const app = express();
const fs = require('fs');
const PORT = 8081;

app.use(express.json());

//Rota post da soma
app.post("/soma", (req, res) => {

    try {
        const { numeros } = req.body; //Constante de números que será enviado no corpo da requisição

        //Checagem de array
        if (!Array.isArray(numeros)) {
            return res.status(400).json({ message: "O número não é uma array" })
        }
        
        //Checagem para ver se existe números
        if (!numeros || numeros.length == 0) {
            return res.status(400).json({ messaeg: "Você não inseriu os números" })
        }


        //Realizando a soma dos números
        soma = numeros.reduce((somaNumero, numeroAtual) => {
            if (!isNaN(numeroAtual)) { //Se o número atual for um número ele realiza a soma
                return somaNumero + numeroAtual;
            } else if (isNaN(numeroAtual)) { //Caso contrário ele não faz nada
                return somaNumero;
            }
        }, 0);

        return res.status(200).json({ message: `A soma dos números é ${soma}` });
    } catch (error) { //Capturando o erro
        console.error(error);
        return res.status(500).json({ message: `Erro interno do servidor ${error}` });
    }
})

//Abrindo servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em https://localhost:${PORT}`)
})