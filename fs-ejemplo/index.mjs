import fs from 'fs';


fs.readFile('./data/ejemplo.txt', 'utf-8', (err,data) =>{
    if(err) throw err;
    console.log(`contenido del archivo: ${data}`);
})


fs.writeFile('./data/nuevo-ejemplo.txt', 'contenido nuevo en un nuevo archivo', (err) => {
    if(err) throw err;
    console.log(`Archivo creado y escrito`)
})


fs.rename('./data/nuevo-ejemplo.txt', './data/archivo-renombrado.txt', (err) => {
    if(err) throw err;
    console.log(`archivo renombrado`);
})