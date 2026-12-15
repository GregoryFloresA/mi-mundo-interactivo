/*
=========================================================
MI MUNDO INTERACTIVO
Archivo: js/navegacion.js

Sistema centralizado de navegación.

Compatible con:
- GitHub Pages.
- Servidor local Raspberry Pi.
- Lector de códigos de barras.
- Teclado.
- Modo de prueba ?prueba=1.

=========================================================
*/

var MMI_Navegacion = (function () {

    "use strict";

    /*
    =====================================================
    VARIABLES
    =====================================================
    */

    var rutaRaiz = "";

    var navegando = false;

    var callbackColeccion = null;

    var callbackAntesDeSalir = null;


    /*
    =====================================================
    CONFIGURACIÓN
    =====================================================

    Desde index.html:

        configurar("");

    Desde paginas/ o niveles/:

        configurar("../");

    =====================================================
    */

    function configurar(ruta) {

        rutaRaiz = ruta || "";

        navegando = false;

    }


    /*
    =====================================================
    DETECTAR MODO DE PRUEBA
    =====================================================
    */

    function esModoPrueba() {

        return (
            window.location.search.indexOf(
                "prueba=1"
            ) !== -1
        );

    }


    /*
    =====================================================
    CONSTRUIR URL
    =====================================================
    */

    function construirURL(ruta) {

        var destino = rutaRaiz + ruta;

        if (esModoPrueba()) {

            if (destino.indexOf("?") === -1) {

                destino += "?prueba=1";

            } else {

                destino += "&prueba=1";

            }

        }

        return destino;

    }


    /*
    =====================================================
    REGISTRAR LIMPIEZA MULTIMEDIA
    =====================================================

    Las páginas podrán registrar una función
    para detener audios y videos antes de navegar.
    */

    function registrarAntesDeSalir(funcion) {

        if (typeof funcion === "function") {

            callbackAntesDeSalir = funcion;

        }

    }


    /*
    =====================================================
    EJECUTAR LIMPIEZA
    =====================================================
    */

    function limpiarAntesDeSalir() {

        if (
            typeof callbackAntesDeSalir === "function"
        ) {

            try {

                callbackAntesDeSalir();

            } catch (error) {

                console.log(
                    "No fue posible completar la limpieza."
                );

            }

        }

    }


    /*
    =====================================================
    NAVEGAR
    =====================================================
    */

    function navegar(ruta) {

        if (navegando) {
            return;
        }

        navegando = true;

        limpiarAntesDeSalir();

        var destino = construirURL(ruta);

        window.location.href = destino;

    }


    /*
    =====================================================
    MENÚ GENERAL
    =====================================================
    */

    function abrirMenu() {

        navegar(
            "paginas/menu.html"
        );

    }


    /*
    =====================================================
    REINO ANIMAL
    =====================================================

    Regresa al selector inicial de niveles.
    */

    function abrirReinoAnimal() {

        navegar(
            "index.html"
        );

    }


    /*
    =====================================================
    ÁREAS EDUCATIVAS
    =====================================================
    */

    function abrirReinoVegetal() {

        navegar(
            "paginas/reino-vegetal.html"
        );

    }


    function abrirFamilia() {

        navegar(
            "paginas/familia.html"
        );

    }


    function abrirCosasCotidianas() {

        navegar(
            "paginas/cosas-cotidianas.html"
        );

    }


    /*
    =====================================================
    NIVELES DEL REINO ANIMAL
    =====================================================
    */

    function abrirNivel(numero) {

        numero = parseInt(numero, 10);

        if (
            numero < 1 ||
            numero > 3 ||
            isNaN(numero)
        ) {

            console.log(
                "Nivel no válido: " + numero
            );

            return;

        }

        navegar(
            "niveles/animal-nivel" +
            numero +
            ".html"
        );

    }


    /*
    =====================================================
    COLECCIONES
    =====================================================

    Las colecciones no necesitan abrir otra página.

    El Nivel 2 y el Nivel 3 podrán recibir
    el número de colección mediante un callback.
    */

    function registrarColeccion(funcion) {

        if (typeof funcion === "function") {

            callbackColeccion = funcion;

        }

    }


    function seleccionarColeccion(numero) {

        numero = parseInt(numero, 10);

        if (
            isNaN(numero) ||
            numero < 1 ||
            numero > 6
        ) {

            return false;

        }

        if (
            typeof callbackColeccion === "function"
        ) {

            callbackColeccion(numero);

            return true;

        }

        return false;

    }


    /*
    =====================================================
    PROCESAR CÓDIGOS GLOBALES
    =====================================================

    Devuelve true si el código fue reconocido.

    Devuelve false si debe procesarlo la página
    correspondiente.
    */

    function procesarCodigoGlobal(codigo) {

        if (!codigo) {
            return false;
        }

        codigo = String(codigo).toUpperCase();

        /*
        MENÚ
        */

        if (codigo === "MENU") {

            abrirMenu();

            return true;

        }


        /*
        TEMAS GENERALES
        */

        if (codigo === "TEMA1") {

            abrirReinoAnimal();

            return true;

        }


        if (codigo === "TEMA2") {

            abrirReinoVegetal();

            return true;

        }


        if (codigo === "TEMA3") {

            abrirFamilia();

            return true;

        }


        if (codigo === "TEMA4") {

            abrirCosasCotidianas();

            return true;

        }


        /*
        NIVELES
        */

        if (codigo === "NIVEL1") {

            abrirNivel(1);

            return true;

        }


        if (codigo === "NIVEL2") {

            abrirNivel(2);

            return true;

        }


        if (codigo === "NIVEL3") {

            abrirNivel(3);

            return true;

        }


        /*
        COLECCIONES
        */

        var coincidencia = /^COLECCION([1-6])$/.exec(
            codigo
        );

        if (coincidencia) {

            return seleccionarColeccion(
                coincidencia[1]
            );

        }


        /*
        CÓDIGO NO GLOBAL

        Ejemplos:

        ANI001
        ANI032
        DIN001
        DIN016

        Estos códigos serán procesados
        por cada nivel.
        */

        return false;

    }


    /*
    =====================================================
    CONSULTAR ESTADO
    =====================================================
    */

    function estaNavegando() {

        return navegando;

    }


    /*
    =====================================================
    FUNCIONES PÚBLICAS
    =====================================================
    */

    return {

        configurar: configurar,

        navegar: navegar,

        construirURL: construirURL,

        abrirMenu: abrirMenu,

        abrirReinoAnimal: abrirReinoAnimal,

        abrirReinoVegetal: abrirReinoVegetal,

        abrirFamilia: abrirFamilia,

        abrirCosasCotidianas: abrirCosasCotidianas,

        abrirNivel: abrirNivel,

        registrarColeccion: registrarColeccion,

        seleccionarColeccion: seleccionarColeccion,

        registrarAntesDeSalir: registrarAntesDeSalir,

        procesarCodigoGlobal: procesarCodigoGlobal,

        esModoPrueba: esModoPrueba,

        estaNavegando: estaNavegando

    };

})();
