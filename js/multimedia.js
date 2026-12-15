/*
=========================================================
MI MUNDO INTERACTIVO
Archivo: js/multimedia.js

Sistema de reproducción multimedia.

Compatible con:
- JPG
- MP3 opcionales
- MP4
- Chromium
- GitHub Pages
- Raspberry Pi

=========================================================
*/

var MMI_Multimedia = (function () {

    "use strict";

    /*
    =====================================================
    VARIABLES
    =====================================================
    */

    var imagen = null;
    var video = null;
    var contenedor = null;

    var audioActual = null;

    var bloqueado = false;

    var sesionActual = 0;

    var temporizadorImagen = null;
    var temporizadorSeguridad = null;

    var callbackFinalizacion = null;


    /*
    =====================================================
    CONFIGURACIÓN
    =====================================================
    */

    var configuracion = {

        tiempoImagen: 3000,

        tiempoTransicion: 500,

        tiempoMaximoVideo: 60000

    };


    /*
    =====================================================
    INICIALIZAR
    =====================================================

    La página debe contener:

    #modoCine
    #imagenAnimal
    #videoAnimal
    */

    function iniciar(opciones) {

        contenedor = document.getElementById(
            "modoCine"
        );

        imagen = document.getElementById(
            "imagenAnimal"
        );

        video = document.getElementById(
            "videoAnimal"
        );

        if (
            !contenedor ||
            !imagen ||
            !video
        ) {

            console.error(
                "Faltan elementos del reproductor multimedia."
            );

            return false;

        }

        if (opciones) {

            if (
                typeof opciones.tiempoImagen === "number"
            ) {

                configuracion.tiempoImagen =
                    opciones.tiempoImagen;

            }

            if (
                typeof opciones.tiempoTransicion === "number"
            ) {

                configuracion.tiempoTransicion =
                    opciones.tiempoTransicion;

            }

        }

        video.setAttribute(
            "playsinline",
            ""
        );

        video.preload = "metadata";

        return true;

    }


    /*
    =====================================================
    ESTADO DEL REPRODUCTOR
    =====================================================
    */

    function estaBloqueado() {

        return bloqueado;

    }


    /*
    =====================================================
    DETENER AUDIO
    =====================================================
    */

    function detenerAudio() {

        if (!audioActual) {
            return;
        }

        try {

            audioActual.pause();

            audioActual.removeAttribute(
                "src"
            );

            audioActual.load();

        } catch (error) {

            console.log(
                "No fue posible detener el audio."
            );

        }

        audioActual = null;

    }


    /*
    =====================================================
    REPRODUCIR AUDIO OPCIONAL
    =====================================================
    */

    function reproducirAudio(ruta) {

        detenerAudio();

        if (!ruta) {
            return null;
        }

        var audio = new Audio();

        audioActual = audio;

        audio.preload = "metadata";

        audio.onerror = function () {

            console.log(
                "Audio no disponible: " + ruta
            );

        };

        audio.src = ruta;

        try {

            var intento = audio.play();

            if (
                intento &&
                typeof intento.catch === "function"
            ) {

                intento.catch(function () {

                    console.log(
                        "No fue posible reproducir el audio."
                    );

                });

            }

        } catch (error) {

            console.log(
                "Error al iniciar audio."
            );

        }

        return audio;

    }


    /*
    =====================================================
    LIMPIAR TEMPORIZADORES
    =====================================================
    */

    function limpiarTemporizadores() {

        if (temporizadorImagen) {

            clearTimeout(
                temporizadorImagen
            );

            temporizadorImagen = null;

        }

        if (temporizadorSeguridad) {

            clearTimeout(
                temporizadorSeguridad
            );

            temporizadorSeguridad = null;

        }

    }


    /*
    =====================================================
    LIBERAR VIDEO
    =====================================================
    */

    function liberarVideo() {

        if (!video) {
            return;
        }

        try {

            video.pause();

            video.onended = null;
            video.onerror = null;

            video.classList.remove(
                "visible"
            );

            video.removeAttribute(
                "src"
            );

            video.load();

        } catch (error) {

            console.log(
                "No fue posible liberar el video."
            );

        }

    }


    /*
    =====================================================
    LIBERAR IMAGEN
    =====================================================
    */

    function liberarImagen() {

        if (!imagen) {
            return;
        }

        imagen.classList.remove(
            "visible"
        );

        imagen.classList.remove(
            "ocultando"
        );

        imagen.onload = null;
        imagen.onerror = null;

        imagen.removeAttribute(
            "src"
        );

    }


    /*
    =====================================================
    OCULTAR MODO CINE
    =====================================================
    */

    function ocultarModoCine() {

        if (!contenedor) {
            return;
        }

        contenedor.classList.remove(
            "visible"
        );

        contenedor.style.display = "none";

    }


    /*
    =====================================================
    FINALIZAR REPRODUCCIÓN
    =====================================================
    */

    function finalizar(mensaje) {

        if (!bloqueado) {
            return;
        }

        limpiarTemporizadores();

        detenerAudio();

        liberarVideo();

        liberarImagen();

        ocultarModoCine();

        bloqueado = false;

        var callback = callbackFinalizacion;

        callbackFinalizacion = null;

        if (typeof callback === "function") {

            callback(mensaje || "");

        }

    }


    /*
    =====================================================
    CANCELAR REPRODUCCIÓN
    =====================================================
    */

    function cancelar() {

        /*
        Invalida cualquier evento pendiente.
        */

        sesionActual++;

        limpiarTemporizadores();

        detenerAudio();

        liberarVideo();

        liberarImagen();

        ocultarModoCine();

        bloqueado = false;

        callbackFinalizacion = null;

    }


    /*
    =====================================================
    REPRODUCIR ANIMAL
    =====================================================
    */

    function reproducirAnimal(
        animal,
        funcionFinalizacion
    ) {

        if (bloqueado) {
            return false;
        }

        if (!animal) {
            return false;
        }

        if (
            !contenedor ||
            !imagen ||
            !video
        ) {

            console.error(
                "Reproductor no inicializado."
            );

            return false;

        }

        /*
        Nueva sesión.
        */

        sesionActual++;

        var miSesion = sesionActual;

        bloqueado = true;

        callbackFinalizacion =
            funcionFinalizacion || null;

        limpiarTemporizadores();

        detenerAudio();

        liberarVideo();

        liberarImagen();

        /*
        Abrir modo cinematográfico.
        */

        contenedor.style.display = "flex";

        setTimeout(function () {

            if (miSesion !== sesionActual) {
                return;
            }

            contenedor.classList.add(
                "visible"
            );

        }, 30);


        /*
        Precargar solamente la imagen actual.
        */

        var nuevaImagen = new Image();

        nuevaImagen.onload = function () {

            if (miSesion !== sesionActual) {
                return;
            }

            imagen.src = animal.imagen;

            /*
            Iniciar zoom suave.
            */

            setTimeout(function () {

                if (miSesion !== sesionActual) {
                    return;
                }

                imagen.classList.add(
                    "visible"
                );

            }, 50);


            /*
            Reproducir nombre si existe MP3.
            */

            if (animal.audio) {

                reproducirAudio(
                    animal.audio
                );

            }


            /*
            Mantener imagen durante 3 segundos.
            */

            temporizadorImagen =
                setTimeout(function () {

                    if (miSesion !== sesionActual) {
                        return;
                    }

                    iniciarVideo(
                        animal.video,
                        miSesion
                    );

                }, configuracion.tiempoImagen);

        };


        nuevaImagen.onerror = function () {

            if (miSesion !== sesionActual) {
                return;
            }

            finalizar(
                "Imagen no disponible"
            );

        };


        nuevaImagen.src = animal.imagen;


        /*
        Temporizador de seguridad.

        Si un video queda bloqueado, evita que
        la aplicación permanezca congelada.
        */

        temporizadorSeguridad =
            setTimeout(function () {

                if (
                    miSesion === sesionActual &&
                    bloqueado
                ) {

                    finalizar(
                        "Tiempo máximo de reproducción alcanzado"
                    );

                }

            }, configuracion.tiempoMaximoVideo);


        return true;

    }


    /*
    =====================================================
    INICIAR VIDEO
    =====================================================
    */

    function iniciarVideo(
        ruta,
        miSesion
    ) {

        if (
            miSesion !== sesionActual
        ) {
            return;
        }

        if (!ruta) {

            finalizar(
                "Video no disponible"
            );

            return;

        }

        video.src = ruta;

        video.load();

        video.onended = function () {

            if (miSesion !== sesionActual) {
                return;
            }

            finalizar("");

        };


        video.onerror = function () {

            if (miSesion !== sesionActual) {
                return;
            }

            finalizar(
                "Video no disponible"
            );

        };


        try {

            var intento = video.play();

            if (
                intento &&
                typeof intento.then === "function"
            ) {

                intento.then(function () {

                    if (
                        miSesion !== sesionActual
                    ) {
                        return;
                    }

                    mostrarVideo();

                }).catch(function () {

                    if (
                        miSesion !== sesionActual
                    ) {
                        return;
                    }

                    finalizar(
                        "No fue posible reproducir el video"
                    );

                });

            } else {

                mostrarVideo();

            }

        } catch (error) {

            finalizar(
                "Error al iniciar el video"
            );

        }

    }


    /*
    =====================================================
    TRANSICIÓN IMAGEN A VIDEO
    =====================================================
    */

    function mostrarVideo() {

        video.classList.add(
            "visible"
        );

        /*
        El video comienza detrás de la imagen.

        Después de un instante se oculta la foto.
        */

        setTimeout(function () {

            imagen.classList.add(
                "ocultando"
            );

            imagen.classList.remove(
                "visible"
            );

        }, 150);

    }


    /*
    =====================================================
    FUNCIONES PÚBLICAS
    =====================================================
    */

    return {

        iniciar: iniciar,

        reproducirAnimal: reproducirAnimal,

        reproducirAudio: reproducirAudio,

        detenerAudio: detenerAudio,

        cancelar: cancelar,

        estaBloqueado: estaBloqueado

    };

})();
