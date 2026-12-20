// Importa Express, el framework para crear el servidor y las rutas REST
const express = require("express");
const app = express();

// Puerto donde escuchara el servidor
const port = 3000;

// Middleware: se ejecuta en toda ruta que empiece por /laptops antes de llegar al endpoint
// (simula una validacion de token y permisos)
app.use("/laptops", (req, res, next)=>{
    console.log("Ingresa a funcion token para validar token y permisos");
    next(); // continua hacia el endpoint
});

// Middleware: convierte el body JSON de la peticion en un objeto disponible en req.body
app.use(express.json());

// 3.1 CREAR UNA LAPTOP
// POST /laptops -> recibe la laptop en el body (sin id), la imprime y la devuelve con un id fijo
app.post("/laptops", (req, res)=>{
    console.log("Ingresa a creacion de objeto Laptop");

    // Validacion: si faltan datos obligatorios responde 400
    // Con if/else solo se envia una respuesta: o el error o la laptop
    if(!req.body.marca || !req.body.procesador){
        return res.status(400).send({error: "faltan datos"});
    }else{
        // Imprime en consola el JSON recibido (captura pedida en la entrega)
        console.log(req.body);

        // Devuelve el mismo objeto agregando un id fijo
        res.send({ id: 100, ...req.body });
    }
});

// 3.2 RECUPERAR UNA LAPTOP
// GET /laptops/:id -> devuelve una laptop con valores fijos usando el id de la URL
app.get("/laptops/:id", (req, res)=>{
    console.log("Consultar Laptop por Id");

    // Validacion: el id de la URL debe ser un numero
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).send({error: "El id debe ser un numero"});
    }else{
        // Id valido: devuelve la laptop con valores fijos
        res.send({
            id: id,
            marca: "Lenovo",
            procesador: "Intel core i5",
            memoria: "16 GB",
            disco: "1 TB"
        });
    }
});

// 3.3 RECUPERAR TODAS LAS LAPTOPS
// GET /laptops -> devuelve un arreglo con 5 laptops distintas
app.get("/laptops", (req, res)=>{
    console.log("Consultar todos los datos");

    const laptops = [
        { id: 1, marca: "Lenovo", procesador: "Intel core i5", memoria: "16 GB", disco: "1 TB" },
        { id: 2, marca: "HP",     procesador: "Intel core i7", memoria: "32 GB", disco: "512 GB SSD" },
        { id: 3, marca: "Dell",   procesador: "AMD Ryzen 5",   memoria: "8 GB",  disco: "256 GB SSD" },
        { id: 4, marca: "Asus",   procesador: "AMD Ryzen 7",   memoria: "16 GB", disco: "1 TB SSD" },
        { id: 5, marca: "Apple",  procesador: "Apple M2",      memoria: "8 GB",  disco: "512 GB SSD" }
    ];
    res.send(laptops);
});

// 3.4 ACTUALIZAR UNA LAPTOP
// PUT /laptops/:id -> imprime el id de la URL y devuelve el mismo JSON recibido en el body
app.put("/laptops/:id", (req, res) =>{
    const id = req.params.id;
    console.log("Actualiza el objeto laptop");

    // Validacion: la marca es obligatoria
    if(!req.body.marca){
        return res.status(400).send({error: "Faltan datos requeridos"});
    }else{
        // Imprime el id recibido por URL (captura pedida en la entrega)
        console.log("Id recibido por URL: " + id);

        // Devuelve el mismo objeto que llego en el body
        res.send(req.body);
    }
});

// 3.5 ELIMINAR UNA LAPTOP
// DELETE /laptops/:id -> imprime el id y responde 200 con cuerpo vacio
app.delete("/laptops/:id", (req, res)=>{
    const id = req.params.id;
    console.log("Eliminar laptop. Id recibido por URL: " + id);
    res.status(200).send();
});

// Inicia el servidor y queda escuchando peticiones
app.listen(port, ()=>{
    console.log("Servidor iniciado correctamente en el puerto: " + port);
});
