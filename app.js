//Constantes de importações e porta
const express = require('express');
const app = express();
const fs = require('fs');
const PORT = 8081;

app.use(express.json());

//Rota post de usuários
app.post("/usuarios/novo", (req, res) => {
    try {

        //Constantes de rota
        const { nome, email, senha } = req.body;
        senhaString = String(senha);

        //Variáveis para definir o vetor de usuários e os usuários que foram adicionados no corpo da requisição
        let usuarios = [];
        let usuarioAdicionado = req.body;
    
        //Checagem para ver se nome existe ou se tem menos que 3 cáracteres
        if (!nome || nome.length < 3 || !isNaN(nome)) {
            return res.status(400).json({ message: "Seu nome precisa conter pelo menos 3 cáracteres ou você não inseriu um, ou você inseriu números" });
        }

        //Checagem para ver se senha existe ou se tem menos que 4 cáracteres
        if (!senha || senhaString.length < 4) {
            return res.status(400).json({ message: "Sua senha precisa conter pelo 4 cáracteres ou você não inseriu uma" });
        }
        //Checagem para ver se email existe ou se não possui @
        if (!email || !email.includes("@")) {
            return res.status(400).json({ message: "Seu email precisa conter um @ ou você não inseriu um" });
        }

        let data = fs.readFileSync("./usuarios.json", "utf-8"); //Lendo arquivo json
        //Checagem de arquivo existente ou tem conteúdo
        if (fs.existsSync("usuarios.json")) {
            //Checagem se existe algo no arquivo json e se não existir coloca estrutura adequada no arquivo
            if (!data) {
                data = "[]";
            }
            usuarios = JSON.parse(data); //Se existe algo no arquivo a constante de usuários vai ser igual ao que tem no arquivo
        }
        usuarios.push(usuarioAdicionado); //Adicionando novo usuário a array de usuarios
        fs.writeFileSync("usuarios.json", JSON.stringify(usuarios)); //Adicionado os usuários novos ao arquivo json
        return res.status(200).json({ message: "Usúario criado com sucesso" }); //Retornando mensagem

    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: `Erro do servidor ${error}` });
    }
})

//Abrindo servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em https://localhost:${PORT}`)
})