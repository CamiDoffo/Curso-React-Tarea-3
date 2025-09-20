class Tarea {
    constructor(id, titulo) {
        this.id = id
        this.titulo = titulo
        this.completada = false
    }

    getId() {
        return this.id
    }
    getTitulo() {
        return this.titulo
    }
    getCompletada() {
        return this.completada
    }

    toggleEstado() {
        this.completada = !this.completada
    }
}

class GestorTareas {
    tareas = []

    getTareas() {
        return this.tareas
    }

    agregarTarea(titulo) {
        const nueva_tarea = new Tarea(this.tareas.length + 1, titulo)
        this.tareas.push(nueva_tarea)
    }

    listarTareas() {
        this.tareas.forEach(
            tarea => console.log(`Tarea ${tarea.getId()}: ${tarea.getTitulo()}; Completada: ${tarea.getCompletada()}`)
        )
    }

    buscarPorTitulo(titulo) {
        return this.tareas.find(tarea => tarea.getTitulo() === titulo)
    }

    listarCompletadas() {
        for (const tarea of this.tareas.filter(tarea => tarea.getCompletada() === true)) {
            console.log(`Tarea ${tarea.getId()}: ${tarea.getTitulo()}; Completada: ${tarea.getCompletada()}`)
        }
    }
}

const gestorTareas = new GestorTareas()

async function cargarTareas(ms) {
    console.log("Cargando las tareas...")
    return new Promise(resolve => setTimeout(() => {
        gestorTareas.agregarTarea('Cocinar')
        gestorTareas.agregarTarea('Limpiar')
        gestorTareas.agregarTarea('Estudiar')
        const tareas_iniciales = gestorTareas.getTareas()
        resolve(tareas_iniciales)
    }, ms))
}

function cargarUsuarios() {
    console.log("Cargando usuarios en paralelo...")
    return new Promise((resolve) => {
        setTimeout(() => resolve([ "Usuario1", "Usuario2" ]), 1500);
    });
}

const [ tareas, usuarios ] = await Promise.all([ cargarTareas(), cargarUsuarios() ])
gestorTareas.listarTareas()
console.log("Tareas cargadas correctamente")
console.log("Usuarios:", usuarios)

function simulacionConsola() {
    // Simulacion de interaccion con consola
    gestorTareas.agregarTarea('Caminar')
    console.log("Tareas:", tareas.map(tarea => tarea.getTitulo()));
    console.log('Actualizando estado de tareas...')
    setTimeout(() => {
        gestorTareas.buscarPorTitulo('Limpiar').toggleEstado()
        gestorTareas.buscarPorTitulo('Cocinar').toggleEstado()
        console.log("Tareas Completadas:")
        gestorTareas.listarCompletadas()
    }, 2000)
}

setTimeout(() => {
    console.log("Agregando nueva tarea...")
    setTimeout(simulacionConsola, 2000)
}, 2000)