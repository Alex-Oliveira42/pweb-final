const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const express = require('express');
const cors = require('cors');
const {MongoClient} = require("mongodb");
const app = express();
const path = require('path');


app.use(cors());

const uri = "mongodb://user2:123@ac-bja1nli-shard-00-00.xuuwyte.mongodb.net:27017,ac-bja1nli-shard-00-01.xuuwyte.mongodb.net:27017,ac-bja1nli-shard-00-02.xuuwyte.mongodb.net:27017/?ssl=true&replicaSet=atlas-5j2m29-shard-0&authSource=admin&appName=Cluster0";

const client = new MongoClient(uri);

async function conectar() {
    await client.connect ();
}

conectar();

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
})

app.get("/tipo/:refeição", async (req, res) => {

try {
    const database = client.db("refeições")
    const collection = database.collection("refeições")
    const tipo = req.params.refeição
    const resultados = await collection.find({tipo: (tipo)}).toArray()

    res.json(resultados)
 } catch (e) {
        console.log(e)
        res.status(500).send("Erro ao buscar dados")
    }
})

app.listen(3000, () => {
    console.log("Servidor rodando");
})