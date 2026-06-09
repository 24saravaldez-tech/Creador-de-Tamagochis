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
        let coloresPermitidos = ['#22c55e', '#ef4444', '#a855f7', '#3b82f6', '#111827']
        if (coloresPermitidos.includes(value)) {
            this.#color = value
        } else {
            throw new Error('El color seleccionado no es valido')
        }
    }

    set alimentacion(value) {
        let alimentacionesPermitidas = ['carnivoro', 'herbivoro', 'omnivoro', 'insectivoro']
        if (alimentacionesPermitidas.includes(value)) {
            this.#alimentacion = value
        } else {
            throw new Error('La alimentacion seleccionado no es valido')
        }
    }

    set edad(value) {
        if (value > 0 && value <= 100) {
            this.#edad = value
        } else {
            throw new Error('Tu tamagotchi no puede tener mas de 100 años ni menos de 1')
        }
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
    let html = ''

    try {
        let nuevoMonstruo = new Monstruo(event.target.nombre.value, event.target.color.value, event.target.alimentacion.value, event.target.edad.value)
        monstruos.push(nuevoMonstruo)

        monstruos.forEach(monstruo => {
            html += `                  
                <div class="col-12">
                    <article class="monster-card">
                        <div class="monster-card__header">
                            <div class="monster-avatar" style="background:${monstruo.color};">👾</div>
                            <div>
                                <h3 class="monster-title mb-0">${monstruo.name}</h3>
                                <div class="monster-subtitle">${monstruo.alimentacion} · ${monstruo.edad} años</div>
                            </div>
                        </div>
                        <div class="monster-card__body">
                            <div class="monster-meta">
                                <div class="monster-meta__item">
                                    <span class="monster-meta__label">Color</span>
                                    <span class="monster-meta__value">${monstruo.color}</span>
                                </div>
                                <div class="monster-meta__item">
                                    <span class="monster-meta__label">Alimentación</span>
                                    <span class="monster-meta__value">${monstruo.alimentacion}</span>
                                </div>
                            </div>
                            <div class="monster-actions">
                                <button type="button"
                                    class="btn btn-success monster-action" data-id="${monstruo.id}">Comer</button>
                                <button type="button"
                                    class="btn btn-info monster-action" data-id="${monstruo.id}">Llorar</button>
                                <button type="button"
                                    class="btn btn-warning monster-action" data-id="${monstruo.id}">Dormir</button>
                                <button type="button"
                                    class="btn btn-danger monster-action" data-id="${monstruo.id}">Hablar</button>
                            </div>
                        </div>
                    </article>
                </div>`

        })

    } catch (error) {
        showMessage(error.message)
        const alert = bootstrap.Alert.getOrCreateInstance('#alerta')
        setTimeout(() => {
            alert.close()
        }, 5000)
    }

    visual.innerHTML = html
    formulario.reset()

})

visual.addEventListener('click', (event) => {
    let monstruo = monstruos.find(item => item.id == event.target.getAttribute('data-id'))

    if (event.target.classList.contains('btn-success')) {
        monstruo.comer()
    } else if (event.target.classList.contains('btn-info')) {
        monstruo.llorar()
    } else if (event.target.classList.contains('btn-warning')) {
        monstruo.dormir()
    } else if (event.target.classList.contains('btn-danger')) {
        monstruo.hablar()
    }
})

const showMessage = (message) => {
    let alert = `<div id="alerta" class="alert alert-danger alert-dismissible fade show" role="alert">
  <strong>Error! </strong> ${message}
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>`;

    let revisarAlerta = document.querySelector('#alerta')
    if (revisarAlerta) {
        revisarAlerta.remove()
    }
    formulario.insertAdjacentHTML('beforebegin', alert)
}