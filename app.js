const express = require("express");
const app = express();
const port = 3000;
let siguienteId =1;

app.use("/laptops", (req, res, next)=>{
    console.log("Ingresa a funcion token para validar token y permisos");
    next();
    
})
app.use(express.json());

app.post("/laptops", (req, res)=>{
    console.log("Ingresa a creacion de objeto Laptop");
    req.body.id = siguienteId++;
    res.send(req.body);
});


app.listen(port, ()=>{
    console.log("Servidor iniciado correctamnete en el puerto: " +port);
});