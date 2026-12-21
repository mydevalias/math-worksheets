export default {
    language: 'Español',
    pageTitle: 'Cómo se resuelve',
    back: 'Volver a las hojas de ejercicios',
    signs: 'En nuestras hojas, x significa "por" y : significa "dividido entre".',
    watchOut: '¡Cuidado!',
    tryIt: 'Ahora tú',
    showSolution: 'Ver la solución',
    another: 'Otro ejercicio',
    topics: {
        expressions: {
            title: '¿Qué hago primero?',
            idea: 'Los calcetines van antes que los zapatos. Las cuentas también tienen un orden: primero los paréntesis, luego x y :, y al final + y -. Si dos son igual de fuertes, ve de izquierda a derecha.',
            examples: [
                ['Primero el paréntesis. Nos dice: "¡Yo voy primero!"', 'Luego x y :', 'Al final, + y -'],
                ['¿Hay muchos? Empieza por la caja más pequeña, la de en medio: ( )', 'Luego la caja que la rodea: [ ]. Dentro, x también va antes que -', 'Luego la caja más grande: { }', 'Ya no quedan paréntesis. ¡Termina la cuenta!'],
                ['Un 2 pequeñito significa: el número por sí mismo.', 'Un 3 pequeñito significa: usa el número tres veces.', '√ pregunta: ¿qué número por sí mismo da 9? Es el 3. Esto se hace antes que x y :'],
            ],
            watch: '¡No empieces siempre por la izquierda! Aquí 4 x 5 va primero.',
        },
        equations: {
            title: 'Encuentra el número secreto a',
            idea: 'La letra a es un número escondido. Para encontrarlo, camina hacia atrás y deshaz cada paso. + y - se deshacen entre sí. x y : también.',
            examples: [
                ['El último paso fue + 5. Deshazlo: quita 5.', 'Antes estaba x 3. Deshazlo: divide entre 3. ¡Lo encontraste, a es 7!', 'Comprueba: pon 7 en el lugar de a. ¡Funciona!'],
            ],
            watch: 'Aquí a es la parte que se quitó. ¡No sumes! Haz 20 - 8.',
        },
        remainder: {
            title: 'Repartir y que sobre algo',
            idea: 'Tienes 47 caramelos para 5 amigos. Todos reciben lo mismo. Puede que sobren algunos.',
            examples: [
                ['Da 9 a cada uno. Así usas 45 caramelos. Con 10 serían 50: ¡demasiados!', 'Cuenta lo que queda: 2 caramelos.', 'Escribe 9 r 2. La r significa "sobran" (el resto).'],
            ],
            watch: 'Esto está mal: sobran 7, pero solo hay 5 amigos. ¡A cada uno le toca uno más! Lo que sobra debe ser menor que el número entre el que divides.',
        },
        fractions: {
            title: 'Una parte de un número',
            idea: 'Piensa en una pizza. El número de abajo dice en cuántas partes iguales se corta. El número de arriba dice cuántas partes tomas. En la hoja, "3/4 of 20" quiere decir "3/4 de 20".',
            examples: [
                ['Abajo hay un 4: haz 4 partes iguales. Cada parte es 5.', 'Arriba hay un 3: toma 3 partes. ¡Son 15!'],
            ],
            watch: 'Divide entre el número de abajo y luego multiplica por el de arriba. ¡No los cambies!',
        },
        rounding: {
            title: 'Redondear números',
            idea: 'Redondear es ir al número fácil más cercano, como caminar a la parada de autobús más cercana. En la hoja, "to the nearest 10" quiere decir "a la decena más cercana", y con 100, "a la centena más cercana".',
            examples: [
                ['El 47 está entre 40 y 50.', 'Mira la última cifra: 7. Es 5 o más, así que sube a 50.'],
                ['El 4738 está entre 4700 y 4800.', 'Para las centenas, mira la cifra siguiente, la de las decenas: 3. Es menor que 5, así que baja a 4700.'],
            ],
            watch: '¿Justo en el medio? ¡Entonces subimos!',
        },
        roman: {
            title: 'Números romanos',
            idea: 'Hace mucho tiempo, los romanos escribían los números con letras. Cada letra vale algo. Aprende las letras y luego júntalas. En la hoja, "in Roman numerals" quiere decir "en números romanos".',
            examples: [
                ['¿Una letra que vale menos va después de una que vale más? Suma.', '¿Una letra que vale menos va antes de una que vale más? Resta.', 'Para escribir un número, primero sepáralo: 40 y 7. Escribe cada parte y luego júntalas.'],
            ],
            watch: 'Nunca escribas la misma letra cuatro veces. El 4 es IV, no IIII.',
        },
    },
};
