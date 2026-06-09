let visual = document.querySelector('#divVisual')
let monstruos = []

class Monstruo {
    #name;
    #color;
    #alimentacion;
    #edad;
    #vida;
    #id;
    constructor(name, color, alimentacion, edad) {
        this.name = name
        this.color = color
        this.alimentacion = alimentacion
        this.edad = edad
        this.#vida = 100;
        this.#id = Monstruo.createId()
    }

    set name(value) {
        if (value.length >= 5) {
            this.#name = value
        } else {
            throw new Error('El nombre debe contener al menos 5 caracteres')
        }

    }

    set color(value) {
        this.#color = value
    }

    set alimentacion(value) {
        this.#alimentacion = value
    }

    set edad(value) {
        this.#edad = value
    }

    get name() {
        return this.#name
    }

    get color() {
        return this.#color
    }

    get alimentacion() {
        return this.#alimentacion
    }

    get edad() {
        return this.#edad
    }

    get vida() {
        return this.#vida
    }

    get id() {
        return this.#id
    }

    static createId() {
        return Date.now() + (Math.floor(Math.random() * 100))
    }

    comer() {
        console.log('Comiendo...')
    }

    llorar() {
        console.log('Llorando...')
    }

    dormir() {
        console.log('Durmiendo...')
    }

    hablar() {
        console.log('Hablando...')
    }

}


let inputNombre = document.querySelector('#nombre');
let previewNombre = document.querySelector('#previewNombre')

inputNombre.addEventListener('input', (event) => {
    previewNombre.textContent = event.target.value
    if (event.target.value === '') {
        previewNombre.textContent = 'Tu Personaje'
    }

})




let inputColor = document.querySelector('#color');
let previewColor = document.querySelector('#previewColor')
let divColor = document.querySelector('#div-Color')

inputColor.addEventListener('change', (event) => {
    previewColor.textContent = event.target.value
    divColor.className = 'd-flex'
    divColor.style = `background-color: ${event.target.value}; width: 15px; height: 15px;`
})




let inputAlimentacion = document.querySelector('#alimentacion');
let previewAlimentacion = document.querySelector('#previewAlimentacion')

inputAlimentacion.addEventListener('change', (event) => {
    previewAlimentacion.textContent = event.target.value
})




let inputEdad = document.querySelector('#edad');
let previewEdad = document.querySelector('#previewEdad')

inputEdad.addEventListener('input', (event) => {
    previewEdad.textContent = event.target.value
    if (event.target.value === '') {
        previewEdad.textContent = 'En años'
    }
})




let formulario = document.querySelector('#monsterForm');
formulario.addEventListener('submit', (event) => {
    event.preventDefault()
    let nuevoMonstruo = new Monstruo(event.target.nombre.value, event.target.color.value, event.target.alimentacion.value, event.target.edad.value)
    monstruos.push(nuevoMonstruo)
    //  console.log(nuevoMonstruo)

    let html = `                  
                <div class="col-12">
                    <article class="monster-card">
                        <div class="monster-card__header">
                            <div class="monster-avatar" style="background:${nuevoMonstruo.color};">👾</div>
                            <div>
                                <h3 class="monster-title mb-0">${nuevoMonstruo.name}</h3>
                                <div class="monster-subtitle">${nuevoMonstruo.alimentacion} · ${nuevoMonstruo.edad} años</div>
                            </div>
                        </div>
                        <div class="monster-card__body">
                            <div class="monster-meta">
                                <div class="monster-meta__item">
                                    <span class="monster-meta__label">Color</span>
                                    <span class="monster-meta__value">${nuevoMonstruo.color}</span>
                                </div>
                                <div class="monster-meta__item">
                                    <span class="monster-meta__label">Alimentación</span>
                                    <span class="monster-meta__value">${nuevoMonstruo.alimentacion}</span>
                                </div>
                            </div>
                            <div class="monster-actions">
                                <button type="button"
                                    class="btn btn-success monster-action comer" data-id="${nuevoMonstruo.id}">Comer</button>
                                <button type="button"
                                    class="btn btn-info monster-action llorar" data-id="${nuevoMonstruo.id}">Llorar</button>
                                <button type="button"
                                    class="btn btn-warning monster-action dormir" data-id="${nuevoMonstruo.id}">Dormir</button>
                                <button type="button"
                                    class="btn btn-danger monster-action hablar" data-id="${nuevoMonstruo.id}">Hablar</button>
                            </div>
                        </div>
                    </article>
                </div>`

    visual.innerHTML = html

    let botonesComer = document.querySelectorAll('.comer')

    botonesComer.forEach(item => item.addEventListener('click', (event) => {

        let id = parseInt(event.target.getAttribute('data-id')) //Busco el id pasandolo a numero o parseandolo
        let monstruo = monstruos.find(item => item.id === id) //Creo la variable monstruo en singular. El resultado depende del valor encontrado del array de monstuos, buscando que el item.id sea igual al id que fue presionado.
        monstruo.comer() //Se llama a la funcion comer para monstruo.

        console.log(event.target.getAttribute('data-id'))
    }))


    let botonesLlorar = document.querySelectorAll('.llorar')

    botonesLlorar.forEach(item => item.addEventListener('click', (event) => {

        let id = parseInt(event.target.getAttribute('data-id')) //Busco el id pasandolo a numero o parseandolo
        let monstruo = monstruos.find(item => item.id === id) //Creo la variable monstruo en singular. El resultado depende del valor encontrado del array de monstuos, buscando que el item.id sea igual al id que fue presionado.
        monstruo.llorar() //Se llama a la funcion comer para monstruo.

        console.log(event.target.getAttribute('data-id'))
    }))


    let botonesDormir = document.querySelectorAll('.dormir')

    botonesDormir.forEach(item => item.addEventListener('click', (event) => {

        let id = parseInt(event.target.getAttribute('data-id')) //Busco el id pasandolo a numero o parseandolo
        let monstruo = monstruos.find(item => item.id === id) //Creo la variable monstruo en singular. El resultado depende del valor encontrado del array de monstuos, buscando que el item.id sea igual al id que fue presionado.
        monstruo.dormir() //Se llama a la funcion comer para monstruo.

        console.log(event.target.getAttribute('data-id'))
    }))


    let botonesHablar = document.querySelectorAll('.hablar')

    botonesHablar.forEach(item => item.addEventListener('click', (event) => {

        let id = parseInt(event.target.getAttribute('data-id')) //Busco el id pasandolo a numero o parseandolo
        let monstruo = monstruos.find(item => item.id === id) //Creo la variable monstruo en singular. El resultado depende del valor encontrado del array de monstuos, buscando que el item.id sea igual al id que fue presionado.
        monstruo.hablar() //Se llama a la funcion comer para monstruo.

        console.log(event.target.getAttribute('data-id'))
    }))
})


