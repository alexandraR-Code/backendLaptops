const express = require("express");
const app = express();
const port = 3000;
let siguienteId = 1;
let laptops = [];

app.use("/laptops", (req, res, next)=>{
    console.log("Ingresa a funcion token para validar token y permisos");
    next();
    
});
app.use(express.json());

app.post("/laptops", (req, res)=>{
    console.log("Ingresa a creacion de objeto Laptop");
    req.body.id = siguienteId++;
    laptops.push(req.body);
    res.send(req.body);
    if(!req.body.marca || !req.body.mdelo || !req.body.procesador){
        return res.status(400).send({error: "faltas datos"});
    }
    
});

app.get("/laptops/:id", (req, res)=>{
    const id = req.params.id;
    console.log("Consultar Laptop por Id");
    const laptopEncontrada = laptops.find((laptop) => laptop.id == id);
    if(laptopEncontrada){
        res.send(laptopEncontrada);
    }else{
        return res.status(404).json({error: "Lapto no encontrada"})
    }
});

app.get("/laptops", (req, res)=>{
    console.log("Consultar todos los datos");
    console.log(req.body);
    res.send(laptops);
    if(laptops.length === 0){
       return res.status(404).send({error: "No hay laptops registradas"});
    }
});

app.put("/laptops/:id", (req, res) =>{
    const id = req.params.id;
    console.log("Actualiza el objeto lapto");
    let laptoEncontrada = laptops.find(laptop => laptop.id == id); // constante no cambia su valor
    if(!req.body.marca){
        return res.status(400).send({error: "Faltan datos requeridos"});
    }
    if(laptoEncontrada){
        laptoEncontrada.marca = req.body.marca;
        laptoEncontrada.procesador = req.body.procesador;
        laptoEncontrada.memoria = req.body.memoria;
        laptoEncontrada.disco = req.body.disco;
        res.send(laptoEncontrada);
    }else{
        return res.status(404).send({error: "Laptop no encontrada"});
    }
});

app.delete("/laptops/:id", (req, res)=>{
    const id = req.params.id;
    console.log("Encontrada para eliminar lapto por id");
    let laptoEncontrada = laptops.find(laptop => laptop.id = id);
    if(laptoEncontrada){
        laptops = laptops.filter(laptop => laptop.id =id);
        res.send({error: "laptoop eliminada"});
    }

})






app.listen(port, ()=>{
    console.log("Servidor iniciado correctamnete en el puerto: " +port);
});