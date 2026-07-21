const botonMostrarChoferes = document.getElementById("boton1");
const panel1 = document.getElementById("panel1");
botonMostrarChoferes.addEventListener("click", () => listarChoferes());

async function listarChoferes ()
    {
    panel1.innerHTML = `Los conductores registrados son: <br>`;
    const respuesta = await fetch("http://localhost:1987/conductores") /* Esta parte es repetitiva, intentar con una funcion solo para cargar datos con la direcion como variable de entrada */
    const informacion = await respuesta.json();
    informacion.sort();
    informacion.forEach(nombre => 
        {
        if (nombre !== "No Registra Dueno")
            {
            panel1.innerHTML += `- <b>${nombre}</b> <br>`;          
            };        
        });
    
    };

const botonMostrarAutos = document.getElementById("boton2");
const panel2 = document.getElementById("panel2");
botonMostrarAutos.addEventListener("click", () => listarAutos());

async function listarAutos ()
    {
    panel2.innerHTML = `Los autos registrados son: <br>`;
    const respuesta = await fetch("http://localhost:1987/autos");
    const informacion = await respuesta.json();
    console.log(informacion);
    informacion.forEach((autos) => /* primer foreach para recorrer el arreglo respuesta, el segundo para los elementos interiores */
        {
        autos.forEach(aux => 
            {
            panel2.innerHTML += `- Modelo: <b>${aux.marca}</b> Patente: <b>${aux.patente}</b> <br>`;
            });
        });
    };

const botonMostrarSinAutos = document.getElementById("boton3");
const panel3 = document.getElementById("panel3");
botonMostrarSinAutos.addEventListener("click", () => listarSinAutos());

async function listarSinAutos ()
    {
    const edad = document.getElementById("edadBusqueda").value;
    panel3.innerHTML = `Los conductores menores a ${edad} an~os sin auto son: <br>`;
    const respuesta = await fetch(`http://localhost:1987/conductoressinauto?edad=${edad}`);
    const informacion = await respuesta.json();
    console.log(informacion);
    console.log(informacion.length === 0);
    if (informacion.length === 0) {panel3.innerHTML += `- No hay registros`};
    informacion.forEach((nombres) =>
        {
        panel3.innerHTML += `- Nombre: <b>${nombres}</b><br>`;
        });
    };

const botonMostrarSolitos = document.getElementById("boton4");
const panel4 = document.getElementById("panel4");
botonMostrarSolitos.addEventListener("click", () => listarSolitos());

async function listarSolitos ()
    {
    const edad = document.getElementById("edadBusqueda").value;
    panel4.innerHTML = `Los conductores y vehiculos sin asignar son: <br>`;
    const respuesta = await fetch(`http://localhost:1987/solitos`);
    const informacion = await respuesta.json();
    console.log(informacion);
    informacion[0].forEach((aux) =>
        {
        panel4.innerHTML += `${aux.nombre} ${aux.edad} an~os <br>`;
        });
     informacion[1].forEach((aux1) =>
        {
        aux1.forEach(aux2 =>
            {
            panel4.innerHTML += `Vehiculo ${aux2.marca} ${aux2.patente} <br>`;
            });
        });/* depende de la informacion entregada por el GET los ciclos y el poder usar directo las posiicones 0 y 1*/
    };

const botonBuscarInicioPatente = document.getElementById("boton5");
const panel5 = document.getElementById("panel5");
botonBuscarInicioPatente.addEventListener("click", () => buscarInicioPatente());

async function buscarInicioPatente ()
    {
    const temp = document.getElementById("inicioPatenteBusqueda").value;
    const patente = temp.toUpperCase();
    panel5.innerHTML = `Datos del Conductor: <br>`;
    
    if (patente.length == 1)
    {
        const respuesta = await fetch(`http://localhost:1987/auto?iniciopatente=${patente}`);
        const informacion = await respuesta.json();
        console.log(informacion);
        if (informacion.length === 0)
            {panel5.innerHTML += "No se ecnontrador datos"}
        else
            {
            informacion.forEach(pos => {
                pos.automoviles.forEach(auto => {
                panel5.innerHTML += `${auto.marca} Patente ${auto.patente} conductor ${pos.nombre} <br>`
                    });
                    });
            };
    }
    else
        {panel5.innerHTML += `Ingrese solo el inicio de la pantente. ${patente} No es una entrada valida`};
    };

const botonBuscarPatente = document.getElementById("boton6");
const panel6 = document.getElementById("panel6");
botonBuscarPatente.addEventListener("click", () => buscarPatente());

async function buscarPatente ()
    {
    const temp = document.getElementById("patenteBusqueda").value;
    const patente = temp.toUpperCase();
    panel6.innerHTML = `Datos del Conductor: <br>`;
    
    const respuesta = await fetch(`http://localhost:1987/auto?patente=${patente}`);
    const informacion = await respuesta.json();
    if (informacion.length === 0)
        {panel6.innerHTML += `No se ecnontrador datos para ${patente}`}
    else
        {
        console.log(informacion);

        informacion.forEach(pos => {
            pos.automoviles.forEach(auto => {
            if(auto.patente == patente)
            {panel6.innerHTML += `${auto.marca} Patente ${auto.patente} conductor ${pos.nombre} <br>`}
                });
                });
        };
    };