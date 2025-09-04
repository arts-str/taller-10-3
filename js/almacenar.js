const contenedor = document.getElementById("contenedor");
const inputText = document.getElementById("item");
const btnLimpiar = document.getElementById("limpiar");
const btnAgregar = document.getElementById("agregar");


let lista = [];

window.onload = () =>{
    let listadoGuardado = localStorage.getItem('listado');
    if (listadoGuardado) {
        let listadoArray = JSON.parse(listadoGuardado);
        listadoArray.forEach((elemento, i) => {
            lista.push(elemento);
            const item = document.createElement('li');
            item.innerHTML = listadoArray[i];
            contenedor.appendChild(item);
        });
    }
}

//parte 1
btnAgregar.addEventListener('click', () => {
    if (inputText.value) {
        lista.push(inputText.value);
        const item = document.createElement('li');
        item.innerHTML = inputText.value;
        contenedor.appendChild(item);
        inputText.value = '';
        agregarALocalStorage(lista);
    } else {
        alert('¡Debes ingresar algo primero!')
    }
});

//parte 3
btnLimpiar.addEventListener('click', ()=> {
    localStorage.removeItem("listado");
    contenedor.innerHTML = "";
    lista = [];
});

function agregarALocalStorage(lista){
    localStorage.setItem('listado', JSON.stringify(lista));
}