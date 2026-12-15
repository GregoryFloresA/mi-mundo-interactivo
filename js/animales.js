/*
=========================================================
MI MUNDO INTERACTIVO
Archivo: js/animales.js

Catálogo de animales.
64 animales actuales.
16 animales prehistóricos.

TOTAL: 80
=========================================================
*/


/*
=========================================================
FUNCIÓN PARA CREAR UN REGISTRO
=========================================================
*/

function crearAnimal(
    codigo,
    nombre,
    archivo,
    coleccion,
    icono
) {

    var carpetaBase;

    if (codigo.indexOf("DIN") === 0) {

        carpetaBase =
            "recursos/prehistoricos/";

    } else {

        carpetaBase =
            "recursos/animales/";

    }

    var carpeta =
        carpetaBase +
        codigo +
        "-" +
        archivo +
        "/";

    return {

        codigo: codigo,

        nombre: nombre,

        archivo: archivo,

        coleccion: coleccion,

        icono: icono,

        imagen:
            carpeta +
            archivo +
            ".jpg",

        audio:
            carpeta +
            archivo +
            ".mp3",

        video:
            carpeta +
            archivo +
            ".mp4"

    };

}


/*
=========================================================
CATÁLOGO
=========================================================
*/

var MMI_Animales = {


    /*
    =====================================
    ANI001 - ANI032
    =====================================
    */

    ANI001: crearAnimal(
        "ANI001", "León", "leon", 2, "🦁"
    ),

    ANI002: crearAnimal(
        "ANI002", "Elefante", "elefante", 2, "🐘"
    ),

    ANI003: crearAnimal(
        "ANI003", "Perro", "perro", 1, "🐶"
    ),

    ANI004: crearAnimal(
        "ANI004", "Gato", "gato", 1, "🐱"
    ),

    ANI005: crearAnimal(
        "ANI005", "Vaca", "vaca", 1, "🐮"
    ),

    ANI006: crearAnimal(
        "ANI006", "Caballo", "caballo", 1, "🐴"
    ),

    ANI007: crearAnimal(
        "ANI007", "Mono", "mono", 2, "🐵"
    ),

    ANI008: crearAnimal(
        "ANI008", "Oveja", "oveja", 1, "🐑"
    ),

    ANI009: crearAnimal(
        "ANI009", "Gallo", "gallo", 3, "🐓"
    ),

    ANI010: crearAnimal(
        "ANI010", "Pato", "pato", 3, "🦆"
    ),

    ANI011: crearAnimal(
        "ANI011", "Búho", "buho", 3, "🦉"
    ),

    ANI012: crearAnimal(
        "ANI012", "Pingüino", "pinguino", 3, "🐧"
    ),

    ANI013: crearAnimal(
        "ANI013", "Pez payaso", "pezpayaso", 4, "🐠"
    ),

    ANI014: crearAnimal(
        "ANI014", "Tiburón", "tiburon", 4, "🦈"
    ),

    ANI015: crearAnimal(
        "ANI015", "Delfín", "delfin", 4, "🐬"
    ),

    ANI016: crearAnimal(
        "ANI016", "Mariposa", "mariposa", 5, "🦋"
    ),

    ANI017: crearAnimal(
        "ANI017", "Abeja", "abeja", 5, "🐝"
    ),

    ANI018: crearAnimal(
        "ANI018", "Mariquita", "mariquita", 5, "🐞"
    ),

    ANI019: crearAnimal(
        "ANI019", "Rana", "rana", 5, "🐸"
    ),

    ANI020: crearAnimal(
        "ANI020", "Salamandra", "salamandra", 5, "🦎"
    ),

    ANI021: crearAnimal(
        "ANI021", "Ballena", "ballena", 4, "🐋"
    ),

    ANI022: crearAnimal(
        "ANI022", "Cerdo", "cerdo", 1, "🐷"
    ),

    ANI023: crearAnimal(
        "ANI023", "Conejo", "conejo", 1, "🐰"
    ),

    ANI024: crearAnimal(
        "ANI024", "Jirafa", "jirafa", 2, "🦒"
    ),

    ANI025: crearAnimal(
        "ANI025", "Cebra", "cebra", 2, "🦓"
    ),

    ANI026: crearAnimal(
        "ANI026", "Oso", "oso", 2, "🐻"
    ),

    ANI027: crearAnimal(
        "ANI027", "Cocodrilo", "cocodrilo", 2, "🐊"
    ),

    ANI028: crearAnimal(
        "ANI028", "Tortuga", "tortuga", 4, "🐢"
    ),

    ANI029: crearAnimal(
        "ANI029", "Águila", "aguila", 3, "🦅"
    ),

    ANI030: crearAnimal(
        "ANI030", "Pulpo", "pulpo", 4, "🐙"
    ),

    ANI031: crearAnimal(
        "ANI031", "Zorzal", "zorzal", 3, "🐦"
    ),

    ANI032: crearAnimal(
        "ANI032", "Serpiente", "serpiente", 2, "🐍"
    ),


    /*
    =====================================
    ANI033 - ANI064
    =====================================
    */

    ANI033: crearAnimal(
        "ANI033", "Cabra", "cabra", 1, "🐐"
    ),

    ANI034: crearAnimal(
        "ANI034", "Burro", "burro", 1, "🐴"
    ),

    ANI035: crearAnimal(
        "ANI035", "Llama", "llama", 1, "🦙"
    ),

    ANI036: crearAnimal(
        "ANI036", "Pavo", "pavo", 3, "🦃"
    ),

    ANI037: crearAnimal(
        "ANI037", "Ganso", "ganso", 3, "🦢"
    ),

    ANI038: crearAnimal(
        "ANI038", "Hámster", "hamster", 1, "🐹"
    ),

    ANI039: crearAnimal(
        "ANI039", "Tigre", "tigre", 2, "🐯"
    ),

    ANI040: crearAnimal(
        "ANI040", "Hipopótamo", "hipopotamo", 2, "🦛"
    ),

    ANI041: crearAnimal(
        "ANI041", "Rinoceronte", "rinoceronte", 2, "🦏"
    ),

    ANI042: crearAnimal(
        "ANI042", "Gorila", "gorila", 2, "🦍"
    ),

    ANI043: crearAnimal(
        "ANI043", "Panda", "panda", 2, "🐼"
    ),

    ANI044: crearAnimal(
        "ANI044", "Koala", "koala", 2, "🐨"
    ),

    ANI045: crearAnimal(
        "ANI045", "Canguro", "canguro", 2, "🦘"
    ),

    ANI046: crearAnimal(
        "ANI046", "Zorro", "zorro", 2, "🦊"
    ),

    ANI047: crearAnimal(
        "ANI047", "Lobo", "lobo", 2, "🐺"
    ),

    ANI048: crearAnimal(
        "ANI048", "Ardilla", "ardilla", 2, "🐿️"
    ),

    ANI049: crearAnimal(
        "ANI049", "Loro", "loro", 3, "🦜"
    ),

    ANI050: crearAnimal(
        "ANI050", "Flamenco", "flamenco", 3, "🦩"
    ),

    ANI051: crearAnimal(
        "ANI051", "Pavo real", "pavoreal", 3, "🦚"
    ),

    ANI052: crearAnimal(
        "ANI052", "Colibrí", "colibri", 3, "🐦"
    ),

    ANI053: crearAnimal(
        "ANI053", "Pelícano", "pelicano", 3, "🐦"
    ),

    ANI054: crearAnimal(
        "ANI054", "Avestruz", "avestruz", 3, "🐦"
    ),

    ANI055: crearAnimal(
        "ANI055", "Foca", "foca", 4, "🦭"
    ),

    ANI056: crearAnimal(
        "ANI056", "León marino", "leonmarino", 4, "🦭"
    ),

    ANI057: crearAnimal(
        "ANI057", "Caballito de mar", "caballitodemar", 4, "🐠"
    ),

    ANI058: crearAnimal(
        "ANI058", "Medusa", "medusa", 4, "🪼"
    ),

    ANI059: crearAnimal(
        "ANI059", "Estrella de mar", "estrellademar", 4, "⭐"
    ),

    ANI060: crearAnimal(
        "ANI060", "Camaleón", "camaleon", 2, "🦎"
    ),

    ANI061: crearAnimal(
        "ANI061", "Iguana", "iguana", 2, "🦎"
    ),

    ANI062: crearAnimal(
        "ANI062", "Caracol", "caracol", 5, "🐌"
    ),

    ANI063: crearAnimal(
        "ANI063", "Cangrejo", "cangrejo", 4, "🦀"
    ),

    ANI064: crearAnimal(
        "ANI064", "Araña", "arana", 5, "🕷️"
    ),


    /*
    =====================================
    DINOSAURIOS Y PREHISTÓRICOS
    =====================================
    */

    DIN001: crearAnimal(
        "DIN001", "Tiranosaurio rex",
        "tiranosaurio", 6, "🦖"
    ),

    DIN002: crearAnimal(
        "DIN002", "Triceratops",
        "triceratops", 6, "🦕"
    ),

    DIN003: crearAnimal(
        "DIN003", "Estegosaurio",
        "estegosaurio", 6, "🦕"
    ),

    DIN004: crearAnimal(
        "DIN004", "Braquiosaurio",
        "braquiosaurio", 6, "🦕"
    ),

    DIN005: crearAnimal(
        "DIN005", "Velociraptor",
        "velociraptor", 6, "🦖"
    ),

    DIN006: crearAnimal(
        "DIN006", "Anquilosaurio",
        "anquilosaurio", 6, "🦕"
    ),

    DIN007: crearAnimal(
        "DIN007", "Parasaurolophus",
        "parasaurolophus", 6, "🦕"
    ),

    DIN008: crearAnimal(
        "DIN008", "Espinosaurio",
        "espinosaurio", 6, "🦖"
    ),

    DIN009: crearAnimal(
        "DIN009", "Diplodocus",
        "diplodocus", 6, "🦕"
    ),

    DIN010: crearAnimal(
        "DIN010", "Carnotauro",
        "carnotauro", 6, "🦖"
    ),

    DIN011: crearAnimal(
        "DIN011", "Iguanodon",
        "iguanodon", 6, "🦕"
    ),

    DIN012: crearAnimal(
        "DIN012", "Pachycephalosaurus",
        "pachycephalosaurus", 6, "🦖"
    ),

    DIN013: crearAnimal(
        "DIN013", "Apatosaurio",
        "apatosaurio", 6, "🦕"
    ),

    DIN014: crearAnimal(
        "DIN014", "Pteranodon",
        "pteranodon", 6, "🦅"
    ),

    DIN015: crearAnimal(
        "DIN015", "Mosasaurio",
        "mosasaurio", 6, "🌊"
    ),

    DIN016: crearAnimal(
        "DIN016", "Plesiosaurio",
        "plesiosaurio", 6, "🌊"
    )

};


/*
=========================================================
FUNCIONES DE CONSULTA
=========================================================
*/

var MMI_Catalogo = {

    obtener: function(codigo) {

        return MMI_Animales[codigo] || null;

    },

    obtenerPorColeccion: function(numero) {

        var resultado = [];

        for (var codigo in MMI_Animales) {

            if (
                MMI_Animales.hasOwnProperty(codigo)
            ) {

                var animal = MMI_Animales[codigo];

                if (animal.coleccion === numero) {

                    resultado.push(animal);

                }

            }

        }

        return resultado;

    },

    obtenerTodos: function() {

        var resultado = [];

        for (var codigo in MMI_Animales) {

            if (
                MMI_Animales.hasOwnProperty(codigo)
            ) {

                resultado.push(
                    MMI_Animales[codigo]
                );

            }

        }

        return resultado;

    },

    cantidad: function() {

        return this.obtenerTodos().length;

    }

};
