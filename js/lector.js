/*
=========================================================
MI MUNDO INTERACTIVO
Archivo: js/lector.js

Sistema centralizado de lectura de códigos de barras.

Compatible con:
- Lectores USB tipo teclado.
- Lectores que envían ENTER.
- Teclado de PC.
- Modo de prueba manual.

=========================================================
*/

var MMI_Lector = (function () {

    "use strict";

    var campo = null;

    var procesador = null;

    var inicializado = false;

    var modoPrueba = false;


    /*
    =====================================================
    MANTENER FOCO
    =====================================================
    */

    function mantenerFoco() {

        if (!campo) {
            return;
        }

        setTimeout(function () {

            try {

                campo.focus();

            } catch (error) {

                console.log(
                    "No fue posible recuperar el foco del lector."
                );

            }

        }, 100);

    }


    /*
    =====================================================
    NORMALIZAR CÓDIGO
    =====================================================
    */

    function normalizarCodigo(valor) {

        if (!valor) {
            return "";
        }

        return String(valor)
            .replace(/^\s+|\s+$/g, "")
            .toUpperCase();

    }


    /*
    =====================================================
    PROCESAR ENTRADA
    =====================================================
    */

    function procesarEntrada(evento) {

        var tecla = evento.key || evento.keyCode;

        if (
            tecla !== "Enter" &&
            tecla !== 13
        ) {

            return;

        }

        if (evento.preventDefault) {

            evento.preventDefault();

        }

        var codigo = normalizarCodigo(
            campo.value
        );

        campo.value = "";

        if (!codigo) {

            mantenerFoco();

            return;

        }

        if (typeof procesador === "function") {

            procesador(codigo);

        }

        mantenerFoco();

    }


    /*
    =====================================================
    DETECTAR MODO DE PRUEBA
    =====================================================
    */

    function detectarModoPrueba() {

        return (
            window.location.search.indexOf(
                "prueba=1"
            ) !== -1
        );

    }


    /*
    =====================================================
    ACTIVAR MODO DE PRUEBA
    =====================================================
    */

    function activarModoPrueba() {

        if (!campo) {
            return;
        }

        modoPrueba = true;

        campo.classList.add(
            "modo-prueba"
        );

        campo.setAttribute(
            "placeholder",
            "Escribe un código y presiona Enter"
        );

        campo.setAttribute(
            "aria-label",
            "Campo de prueba del lector"
        );

    }


    /*
    =====================================================
    INICIALIZAR LECTOR
    =====================================================
    */

    function iniciar(funcionProcesadora) {

        procesador = funcionProcesadora;

        campo = document.getElementById(
            "codigo"
        );

        if (!campo) {

            console.error(
                "ERROR: No existe el elemento #codigo."
            );

            return false;

        }

        if (!inicializado) {

            campo.addEventListener(
                "keydown",
                procesarEntrada
            );

            document.addEventListener(
                "click",
                mantenerFoco
            );

            window.addEventListener(
                "focus",
                mantenerFoco
            );

            inicializado = true;

        }

        if (detectarModoPrueba()) {

            activarModoPrueba();

        }

        mantenerFoco();

        return true;

    }


    /*
    =====================================================
    PROCESAR CÓDIGO MANUALMENTE
    =====================================================

    Esta función permitirá probar códigos desde
    botones u otras partes de la aplicación.
    */

    function procesarCodigo(codigo) {

        codigo = normalizarCodigo(codigo);

        if (!codigo) {
            return;
        }

        if (typeof procesador === "function") {

            procesador(codigo);

        }

        mantenerFoco();

    }


    /*
    =====================================================
    CONSULTAR ESTADO
    =====================================================
    */

    function estaInicializado() {

        return inicializado;

    }


    function esModoPrueba() {

        return modoPrueba;

    }


    /*
    =====================================================
    FUNCIONES PÚBLICAS
    =====================================================
    */

    return {

        iniciar: iniciar,

        mantenerFoco: mantenerFoco,

        procesarCodigo: procesarCodigo,

        normalizarCodigo: normalizarCodigo,

        estaInicializado: estaInicializado,

        esModoPrueba: esModoPrueba

    };

})();
