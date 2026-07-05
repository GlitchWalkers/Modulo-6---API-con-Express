const http = require("http");
const puerto = 1234;

const servidor = http.createServer((req, res) => 
    {

    const fecha = new Date();
    if (req.method == "GET") 
        {
            /* crear como parte de y no llamar a una pagina.html */
        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Fecha y Hora del Servidor</title>
        </head>
        <body>
            <h1>Fecha y hora actual del servidor</h1>
            <p><strong>Fecha:</strong> ${fecha}</p>
            
        </body>
        </html>
        `);

        };
    }
                                    
);

servidor.listen(puerto, () => {
  console.log(`Servidor ejecutándose en http://localhost:${puerto}`);
});


var saludo = "HOLA DOLA";
console.log(saludo);

/* Esto funciona con express */
const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('hola dola!')
})

app.listen(port, () => {
  console.log(`En el puerto ${port}`)
})
  

const express = require('express');
const app = express();

/* // Ruta: GET /conductoressinauto?edad=<numero>
app.get('/conductoressinauto', async (req, res) => {
    try {
        const { edad } = req.query;

        // 1. Validar que el parámetro 'edad' exista
        if (!edad) {
            return res.status(400).json({ 
                error: "El parámetro 'edad' es obligatorio." 
            });
        }

        // 2. Convertir el parámetro a número entero
        const limiteEdad = parseInt(edad, 10);

        if (isNaN(limiteEdad)) {
            return res.status(400).json({ 
                error: "El parámetro 'edad' debe ser un número válido." 
            });
        }

        // 3. Consultar la base de datos (Ejemplo conceptual)
        // Reemplaza esta lógica con la sintaxis específica de tu ORM o base de datos
        const conductoresFiltrados = await obtenerConductoresSinAuto(limiteEdad);

        // 4. Responder con los datos encontrados
        return res.status(200).json(conductoresFiltrados);

    } catch (error) {
        console.error("Error en el servidor:", error);
        return res.status(500).json({ 
            error: "Ocurrió un error interno en el servidor." 
        });
    }
});
 */