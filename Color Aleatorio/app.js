//sellecionamos los elmentos del dom
const boton = document.querySelector('button');
const color = document.getElementById('color');

// generamos el color hexadecimal aleatorio
function generarColoHexAleatorio(){
    let digitos = '0123456789ABCDEF';
    let color = '#'; // el color comienza con el #


    for (let i = 0; i < 6; i++){
        let indiceAleatorio = Math.floor(Math.random()* 16);
        color += digitos[indiceAleatorio];
    }
    return color;
}


boton.addEventListener('click', function(){
    let colorAleatorio = generarColoHexAleatorio();
    document.body.style.backgroundColor = colorAleatorio;
    color.textContent = colorAleatorio

})
