const titulo = document.getElementById("titulo");
const aviso = document.querySelector(".aviso");

if (titulo) {
    console.log(titulo.textContent);
};

const tareas = document.querySelectorAll(".tarea");
tareas.forEach((tarea, indice) => {
    console.log(indice, tarea.textContent);
});

const textoU = document.querySelector("#textoU");
console.log(textoU);

const tareas1 = document.querySelectorAll(".tarea");

const elemento = document.querySelector(".tarea");
const padre = elemento.closest(".tarea");
console.log("el padre de tarea es:", padre);

//para obtener hijos de un elemento se usa children, devuelve coleccion de hijos.
const hijos = document.querySelector("#lista").children;
console.log(hijos);

//para obtener el primer hijo de un elemento se usa firstElementChild.
const hijo = document.querySelector("#lista").firstElementChild;
console.log(hijo.textContent);

//para obtener el ultimo hijo de un elemento se usa lastElementChild.
const hijoL = document.querySelector("#lista").lastElementChild;
console.log(hijoL.textContent);

const estatico = document.querySelectorAll(".item");
const dinamico = document.getElementsByClassName("item");

console.log("Antes estatico:", estatico.length);
console.log("Antes dinamico:", dinamico.length);

//Agregamos un elemento nuevo con la clase item al DOM.
const nuevo = document.createElement("p");
nuevo.className = "item";
nuevo.textContent = "Elemento 3";
document.getElementById("contenedor").appendChild(nuevo);

console.log("Despues estatico:", estatico.length);
console.log("Despues dinamico:", dinamico.length);

const texto = document.querySelector("#textoU");
const negrita = document.createElement("strong");
negrita.textContent = "Aprender DOM";
texto.textContent = "";
texto.append(negrita);

const campo = document.querySelector("#username");
if (campo) campo.value = "Aprendiz";

const tarea00 = document.querySelector(".tarea");
tarea00.classList.add("destacada");
tarea00.classList.remove("destacada");
tarea00.classList.toggle("hecha", true);
console.log(tarea00.classList.contains("destacada"));

const tarea = document.querySelector(".tarea");
tarea.dataset.id = "42";
tarea.setAttribute("title", "Tarea de practica");
console.log(tarea.dataset.id); // "42"
console.log(tarea.getAttribute("title"));

const lista = document.querySelector("#lista");
const item = document.createElement("li");
item.classList.add("tarea");
item.textContent = "Construir DOM";
lista.append(item);

item.remove();

// PRATICA 2 - TRANSFORMAR

// 1. Cambiar el titulo sin usar innerHTML
titulo.textContent = "Plan de aprendizaje";

// 2. Crear tres tareas nuevas con un arreglo y forEach
const nuevasTareas = ["Estudiar eventos", "Hacer el laboratorio", "Repasar delegación"];
nuevasTareas.forEach((texto) => {
    const li = document.createElement("li");
    li.classList.add("tarea");
    li.textContent = texto;
    lista.append(li);
});

// 3. Agregar la clase "hecha" a la primera tarea
lista.firstElementChild.classList.add("hecha");

// 4. Eliminar la ultima tarea mediante lastElementChild
lista.lastElementChild.remove();

// 5. Verificar el arbol en DevTools (pestaña Elements)
console.log("Tareas en la lista:", lista.children.length);
