/*
=========================================================
MI MUNDO INTERACTIVO
Archivo: js/preguntas.js

Preguntas educativas de los niveles 2 y 3.
=========================================================
*/


/*
=========================================================
PREGUNTAS DEL NIVEL 3
=========================================================

Las preguntas del Nivel 2 se generan
automáticamente desde el catálogo de animales.

=========================================================
*/

var MMI_Preguntas*ivel3 = *

    /*
    DOMÉSTICOS Y GRANJA
    */

    {
        codigo: "ANI003",
        pregunta: "¿Qué animal hace guau?"
    },

    {
        codigo: "ANI004",
        pregunta: "¿Qué animal hace miau?"
    },

    {
        codigo: "ANI005",
        pregunta: "¿Qué animal hace muu?"
    },

    {
        codigo: "ANI006",
        pregunta: "¿Qué animal relincha?"
    },

    {
        codigo: "ANI008",
        pregunta: "¿Qué animal hace bee?"
    },

    {
        codigo: "ANI022",
        pregunta: "¿Qué animal hace oinc?"
    },

    /*
    ANIMALES SALVAJES
    */

    {
        codigo: "ANI001",
        pregunta: "¿Qué animal ruge y tiene melena?"
    },

    {
        codigo: "ANI002",
        pregunta: "¿Qué animal tiene una trompa?"
    },

    {
        codigo: "ANI024",
        pregunta: "¿Qué animal tiene el cuello muy largo?"
    },

    {
        codigo: "ANI025",
        pregunta: "¿Qué animal tiene rayas blancas y negras?"
    },

    {
        codigo: "ANI039",
        pregunta: "¿Qué felino grande tiene rayas negras?"
    },

    {
        codigo: "ANI041",
        pregunta: "¿Qué animal tiene un cuerno en la nariz?"
    },

    {
        codigo: "ANI043",
        pregunta: "¿Qué oso tiene pelaje blanco y negro?"
    },

    {
        codigo: "ANI045",
        pregunta: "¿Qué animal lleva una bolsa en el vientre?"
    },

    /*
    AVES
    */

    {
        codigo: "ANI009",
        pregunta: "¿Qué ave canta quiquiriquí?"
    },

    {
        codigo: "ANI010",
        pregunta: "¿Qué ave hace cuac?"
    },

    {
        codigo: "ANI011",
        pregunta: "¿Qué ave suele ulular?"
    },

    {
        codigo: "ANI049",
        pregunta: "¿Qué ave puede imitar palabras?"
    },

    {
        codigo: "ANI050",
        pregunta: "¿Qué ave rosada tiene patas largas?"
    },

    {
        codigo: "ANI051",
        pregunta: "¿Qué ave despliega una gran cola de colores?"
    },

    /*
    ANIMALES ACUÁTICOS
    */

    {
        codigo: "ANI014",
        pregunta: "¿Qué pez tiene una aleta dorsal grande?"
    },

    {
        codigo: "ANI021",
        pregunta: "¿Qué animal marino es enorme y expulsa aire?"
    },

    {
        codigo: "ANI030",
        pregunta: "¿Qué animal marino tiene ocho brazos?"
    },

    {
        codigo: "ANI057",
        pregunta: "¿Qué animal marino parece un caballo pequeño?"
    },

    {
        codigo: "ANI058",
        pregunta: "¿Qué animal marino tiene cuerpo gelatinoso?"
    },

    {
        codigo: "ANI059",
        pregunta: "¿Qué animal marino tiene forma de estrella?"
    },

    /*
    INSECTOS Y PEQUEÑOS ANIMALES
    */

    {
        codigo: "ANI016",
        pregunta: "¿Qué insecto tiene alas de colores?"
    },

    {
        codigo: "ANI017",
        pregunta: "¿Qué insecto produce miel?"
    },

    {
        codigo: "ANI018",
        pregunta: "¿Qué insecto rojo tiene puntos negros?"
    },

    {
        codigo: "ANI019",
        pregunta: "¿Qué animal salta y hace croac?"
    },

    {
        codigo: "ANI062",
        pregunta: "¿Qué animal lleva una concha en espiral?"
    },

    {
        codigo: "ANI064",
        pregunta: "¿Qué animal tiene ocho patas y teje telarañas?"
    },

    /*
    DINOSAURIOS Y PREHISTÓRICOS
    */

    {
        codigo: "DIN001",
        pregunta: "¿Qué dinosaurio tenía brazos muy cortos?"
    },

    {
        codigo: "DIN002",
        pregunta: "¿Qué dinosaurio tenía tres cuernos?"
    },

    {
        codigo: "DIN003",
        pregunta: "¿Qué dinosaurio tenía placas en la espalda?"
    },

    {
        codigo: "DIN006",
        pregunta: "¿Qué dinosaurio tenía una maza en la cola?"
    },

    {
        codigo: "DIN008",
        pregunta: "¿Qué dinosaurio tenía una vela en la espalda?"
    },

    {
        codigo: "DIN014",
        pregunta: "¿Qué reptil prehistórico podía volar?"
    },

    {
        codigo: "DIN016",
        pregunta: "¿Qué reptil prehistórico tenía cuello largo y cuatro aletas?"
    }

];


/*
=========================================================
SISTEMA DE PREGUNTAS
=========================================================
*/

var MMI_Preguntas = (function() {

    var ultimaPregunta = null;


    /*
    =====================================================
    NIVEL 2
    RECONOCIMIENTO VISUAL
    =====================================================
    */

    function obtenerPreguntaNiv*l2(coleccion) {

        var anima*es =
            MMI_Catalogo.obte*erPorColeccion(
                co*eccion
            );

        if *animales.length === 0) {
         *  return null;
        }

        *ar disponibles = [];

        for *
            var i = 0;
          * i < animales.length;
            *++
        ) {

            if (
 *              !ultimaPregunta ||
 *              animales[i].codigo !*=
                ultimaPregunta.c*digo
            ) {

            *   disponibles.push(
             *      animales[i]
                *;

            }

        }

     *  if (disponibles.length === 0) {

            disponibles = animales;

        }

        var indice = Math.floor(
            Math.random() *
            disponibles.length
        );

        var animal = disponibles[indice];

        var pregunta = {

            nivel: 2,

            texto: "¿Qué animal es este?",

            codigoCorrecto: animal.codigo,

            imagen: animal.imagen,

            nombre: animal.nombre

        };

        ultimaPregunta = pregunta;

        return pregunta;

    }


    /*
    =====================================================
    NIVEL 3
    ASOCIACIÓN DE CARACTERÍSTICAS
    =====================================================
    */

    function obtenerPreguntaNiv*l3(coleccion) {

        var dispo*ibles = [];

        for (
       *    var i = 0;
            i < MMI*PreguntasNivel3.length;
          * i++
        ) {

            var *regunta =
                MMI_Preg*ntasNivel3[i];

            var an*mal =
                MMI_Catalogo*obtener(
                    pregu*ta.codigo
                );

    *       if (!animal) {
            *   continue;
            }

      *     if (
                animal.c*leccion !== coleccion
            * {
                continue;
     *      }

            if (
        *       ultimaPregunta &&
         *      ultimaPregunta.codigoCorrect* ===
                pregunta.codi*o
            ) {
                *ontinue;
            }

          * disponibles.push(
               *pregunta
            );

        }*
        if (disponibles.length ==* 0) {

            ultimaPregunta * null;

            return obtenerPreguntaNivel3(
                coleccion
            );

        }

        var indice = Math.floor(
            Math.random() *
            disponibles.length
        );

        var seleccionada =
            disponibles[indice];

        var resultado = {

            nivel: 3,

            texto: seleccionada.pregunta,

            codigoCorrecto:
                seleccionada.codigo

        };

        ultimaPregunta = resultado;

        return resultado;

    }


    /*
    =====================================================
    REINICIAR HISTORIAL
    =====================================================
    */

    function reiniciar() {

        ultimaPregunta = null;

    }


    /*
    =====================================================
    FUNCIONES PÚBLICAS
    =====================================================
    */

    return {

        obtener*reguntaNivel2:
            obtener*reguntaNivel2,

        obtenerPre*untaNivel3:
            obtenerPre*untaNivel3,

        reiniciar: re*niciar

    };

})();
