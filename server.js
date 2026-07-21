const registro =
    [
    { nombre: "Don Pepe", edad: 55, automoviles: [{ marca: "Nissan", patente: "SDTR51" }, { marca: "Kia", patente: "KDTZ28"}]},
    { nombre: "Pedro", edad: 25, automoviles: [{ marca: "Toyota", patente: "HLSA26"}]},
    { nombre: "Maria", edad: 33, automoviles: [{ marca: "Mercedes", patente: "JFTS47"}]},
    { nombre: "Francisco", edad: 19, automoviles: [{ marca: "Chevrolet", patente: "RTPP97" }, { marca: "Mazda", patente: "RDCS19"}]},
    { nombre: "Camilo", edad: 29, automoviles: []},
    { nombre: "Andres", edad: 35, automoviles: []},
    { nombre: "Mario", edad: 48, automoviles: []},
    { nombre: "Felipe", edad: 33, automoviles: [{ marca: "Ford", patente: "HXJH55"}]},
    { nombre: "No Registra Dueno", edad: "", automoviles: [{ marca: "Jeep", patente: "FFDF88"}]},
    { nombre: "No Registra Dueno", edad: "", automoviles: [{ marca: "Suzuki", patente: "DRTS41"}]},
    { nombre: "No Registra Dueno", edad: "", automoviles: [{ marca: "Honda", patente: "BXVZ67"}]}
    ];

const express = require("express");
const path = require("path");
const morgan = require("morgan");
const app = express();

const port = 1987;

app.use(morgan("dev"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/conductores", (req, res) =>
    {
    const nombres = registro.map(conductor => conductor.nombre);
    res.json(nombres);
    }
    );

app.get("/autos", (req, res) =>
    {
    const autos = registro.map(conductor => conductor.automoviles);
    res.json(autos);
    }
    );

app.get("/conductoressinauto", (req, res) =>
    {
    const edad = req.query.edad;
    const aux = []; //para almacenar las coincidencias de nombres
    registro.forEach(conductor => 
        {
        if (conductor.edad < edad && conductor.automoviles.length === 0)
            {aux.push(conductor.nombre);};
        });
    res.send(aux);
    }
    );

app.get("/solitos", (req, res) =>
    {
    const sinAuto = [];
    const autoSolo = [];
    registro.forEach(conductor => 
        {
        if (conductor.automoviles.length === 0)
            {sinAuto.push(conductor);};

        if (conductor.nombre == "No Registra Dueno")
            {autoSolo.push(conductor.automoviles);};
        });
    const aux = [sinAuto,autoSolo];
    res.send(aux);
    }
    );

app.get("/auto", (req, res) =>
    {
    const patente = req.query.patente || ``;
    const inicioPatente = req.query.iniciopatente || ``; /* el OR es para dar un valor por defecto porque a veces me tiraba error */
    console.log(inicioPatente);
    let aux = [];
        if (inicioPatente.length == 1)
        {
        registro.forEach(conductor => 
            {conductor.automoviles.forEach(autos => 
                    {
                    console.log(autos.patente + " es igual a " + inicioPatente);
                    if (autos.patente.charAt(0) == inicioPatente) 
                        {
                        aux.push(conductor);
                        };
                    }); 
            });
        };
    if (patente !== "")
        {
        /* Break no funciona al encontrar la coincidencia, revisar la sintaxis de find() */
        registro.forEach(conductor => 
            {conductor.automoviles.forEach(autos => 
                    {
                    console.log(autos.patente + " es igual a " + patente);
                    if (autos.patente == patente) 
                        {
                        aux.push(conductor);/*uso la variable que defini del primer forEach para guardar el registro completo */
                        };
                    }); 
            });
        };
    res.send(aux);
    }
    );

app.listen(port, ()=>
    console.log("testeo de server en puerto: "+port)
);