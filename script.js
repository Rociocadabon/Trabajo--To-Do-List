// Seleccionar elementos principales
const inputPrincipal = document.querySelector(".input");
const botonAgregar = document.querySelector(".boton-agregar");
const container = document.querySelector(".container");

// Clase Item
class Item {

    constructor(nuevaTarea) {
        this.nuevaTarea = nuevaTarea;
        this.crearDiv(this.nuevaTarea);
    }

    crearDiv(tarea) {

        // Crear input de la tarea
        const inputItem = document.createElement("input");
        inputItem.type = "text";
        inputItem.disabled = true;
        inputItem.classList.add("item-input");
        inputItem.value = tarea;

        // Crear botón EDITAR
        const botonEditar = document.createElement("button");
        botonEditar.innerHTML = "<i class='fas fa-lock'></i>";
        botonEditar.classList.add("boton-editar");

        // Crear botón REMOVER
        const botonRemover = document.createElement("button");
        botonRemover.innerHTML = "<i class='fas fa-trash'></i>";
        botonRemover.classList.add("boton-remover");

        // Crear div contenedor
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("item");

        // Agregar input y botones al div
        itemDiv.appendChild(inputItem);
        itemDiv.appendChild(botonEditar);
        itemDiv.appendChild(botonRemover);

        // Agregar el div al container
        container.appendChild(itemDiv);

        // -------------------------
        // FUNCIONALIDAD DE BOTONES
        // -------------------------

        // Botón EDITAR
        botonEditar.addEventListener("click", () => {
            inputItem.disabled = !inputItem.disabled;

            if (inputItem.disabled) {
                botonEditar.innerHTML = "<i class='fas fa-lock'></i>";
            } else {
                botonEditar.innerHTML = "<i class='fas fa-lock-open'></i>";
            }
        });

        // Botón REMOVER
        botonRemover.addEventListener("click", () => {
            container.removeChild(itemDiv);
        });
    }
}

// Función para verificar el input
function chequearInput() {
    if (inputPrincipal.value.trim() !== "") {
        new Item(inputPrincipal.value);
        inputPrincipal.value = "";
    }
}

// Evento click en AGREGAR
botonAgregar.addEventListener("click", chequearInput);
