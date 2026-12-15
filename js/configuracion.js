/*
=========================================================
MI MUNDO INTERACTIVO
Archivo: js/configuracion.js

Configuración general de la aplicación.
=========================================================
*/

var MMI_Config = {

    nombre: "Mi Mundo Interactivo",

    version: "2.0",

    /*
    =====================================================
    TIEMPOS
    =====================================================
    */

    tiempos: {

        imagen: 3000,

        transicion: 500,

        felicitacion: 2200,

        reintento: 1800,

        cambioFondo: 300000,

        animacionNivel: 900

    },

    /*
    =====================================================
    RECURSOS
    =====================================================
    */

    recursos: {

        animales: "recursos/animales/",

        prehistoricos: "recursos/prehistoricos/",

        sistema: "recursos/",

        refuerzos: "recursos/"

    },

    /*
    =====================================================
    COLECCIONES
    =====================================================
    */

    colecciones: {

        1: {

            codigo: "COLECCION1",

            nombre: "Domésticos y de granja",

            color: "#F6C89F",

            icono: "🐄"

        },

        2: {

            codigo: "COLECCION2",

            nombre: "Animales salvajes",

            color: "#B8E6B5",

            icono: "🦁"

        },

        3: {

            codigo: "COLECCION3",

            nombre: "Aves",

            color: "#B8DDF5",

            icono: "🐦"

        },

        4: {

            codigo: "COLECCION4",

            nombre: "Animales acuáticos",

            color: "#A5E5E0",

            icono: "🐋"

        },

        5: {

            codigo: "COLECCION5",

            nombre: "Insectos y pequeños animales",

            color: "#DCC6F2",

            icono: "🦋"

        },

        6: {

            codigo: "COLECCION6",

            nombre: "Dinosaurios y prehistóricos",

            color: "#F5B2A8",

            icono: "🦕"

        }

    },

    /*
    =====================================================
    ÁREAS EDUCATIVAS
    =====================================================
    */

    temas: {

        TEMA1: {

            nombre: "Reino Animal",

            pagina: "index.html",

            activo: true

        },

        TEMA2: {

            nombre: "Reino Vegetal",

            pagina: "paginas/reino-vegetal.html",

            activo: false

        },

        TEMA3: {

            nombre: "Mi Familia",

            pagina: "paginas/familia.html",

            activo: false

        },

        TEMA4: {

            nombre: "Cosas Cotidianas",

            pagina: "paginas/cosas-cotidianas.html",

            activo: false

        }

    }

};
