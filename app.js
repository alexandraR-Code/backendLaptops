const express = require("express");
const app = express();
const port = 3000;
let siguienteId = 1;
let laptops = []

app.use("/laptops", (req, res, next)=>{
    console.log("Ingresa a funcion token para validar token y permisos");
    next();
    
})
app.use(express.json());

app.post("/laptops", (req, res)=>{
    console.log("Ingresa a creacion de objeto Laptop");
    if(!req.body.marca || !req.body.mdelo || !req.body.procesador){
        return res.status(400).send("faltas datos");
    }
    req.body.id = siguienteId++;
    laptops.push(req.body);
    res.send(req.body);
});

app.get("/laptops/:id", (req, res)=>{
    const id = req.params.id;
    console.log("Consultar Laptop por Id");
    const laptopEncontrada = laptops.find((laptop) => laptop.id == id);
    if(laptopEncontrada){
        res.send(laptopEncontrada);
    }else{
        return res.status(404).json({"Mensaje": "Lapto no encontrada"});

    }
    
});

app.get("/laptops", (req, res)=>{
    console.log("Consultar todos los datos");
    console.log(req.body);
    res.send(laptops);
    if(laptops.length === 0){
        res.status(404).send("No hay laptops registradas");
    }
})


app.listen(port, ()=>{
    console.log("Servidor iniciado correctamnete en el puerto: " +port);
});