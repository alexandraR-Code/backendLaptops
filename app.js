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
    req.body.id = siguienteId++;
    laptops.push(req.body);
    res.send(req.body);
});

app.get("/laptops/:id", (req, res)=>{
    const id = req.params.id;
    console.log("Consultar Laptop por Id");
    const laptopEncontrada = laptops.find((laptop) => laptop.id == id);
    console.log(laptopEncontrada);
    res.json(laptopEncontrada);
});

app.get("/laptops", (req, res)=>{
    console.log("Consultar todos los datos");
    res.send(laptops);

})


app.listen(port, ()=>{
    console.log("Servidor iniciado correctamnete en el puerto: " +port);
});