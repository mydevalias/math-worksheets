// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3802.
export default {
    sums: ['100 : 2 = 50', '50 - 10 = 40', '100 x 2 = 200', '50 x 3 = 150', '40 + 20 = 60', '200 + 150 + 60 = 410'],
    en: {
        text: 'Park A has 100 lions, half as many snakes as lions, and 10 fewer giraffes than snakes. Park B has twice as many lions as park A, 3 times as many snakes as park A, and 20 more giraffes than park A. How many animals does park B have?',
        steps: ['Snakes in park A', 'Giraffes in park A', 'Lions in park B', 'Snakes in park B', 'Giraffes in park B', 'All the animals in park B'],
        unit: 'animals',
    },
    zh: {
        text: '公园A有100头狮子，蛇的数量是狮子的一半，长颈鹿比蛇少10只。公园B的狮子是公园A的两倍，蛇是公园A的3倍，长颈鹿比公园A多20只。公园B一共有多少只动物？',
        steps: ['公园A的蛇', '公园A的长颈鹿', '公园B的狮子', '公园B的蛇', '公园B的长颈鹿', '公园B所有的动物'],
        unit: '只动物',
    },
    es: {
        text: 'El parque A tiene 100 leones, la mitad de serpientes que de leones y 10 jirafas menos que serpientes. El parque B tiene el doble de leones que el parque A, 3 veces más serpientes que el parque A y 20 jirafas más que el parque A. ¿Cuántos animales tiene el parque B?',
        steps: ['Serpientes del parque A', 'Jirafas del parque A', 'Leones del parque B', 'Serpientes del parque B', 'Jirafas del parque B', 'Todos los animales del parque B'],
        unit: 'animales',
    },
    hi: {
        text: 'पार्क A में 100 शेर हैं, शेरों के आधे साँप हैं, और साँपों से 10 कम जिराफ़ हैं। पार्क B में पार्क A से दुगुने शेर, पार्क A के 3 गुना साँप और पार्क A से 20 ज़्यादा जिराफ़ हैं। पार्क B में कुल कितने जानवर हैं?',
        steps: ['पार्क A के साँप', 'पार्क A के जिराफ़', 'पार्क B के शेर', 'पार्क B के साँप', 'पार्क B के जिराफ़', 'पार्क B के सारे जानवर'],
        unit: 'जानवर',
    },
    ro: {
        text: 'Parcul A are 100 de lei, de două ori mai puțini șerpi decât lei și cu 10 girafe mai puțin decât șerpi. Parcul B are de două ori mai mulți lei decât parcul A, de 3 ori mai mulți șerpi decât parcul A și cu 20 de girafe mai mult decât parcul A. Câte animale are parcul B?',
        steps: ['Șerpii din parcul A', 'Girafele din parcul A', 'Leii din parcul B', 'Șerpii din parcul B', 'Girafele din parcul B', 'Toate animalele din parcul B'],
        unit: 'animale',
    },
    de: {
        text: 'Park A hat 100 Löwen, halb so viele Schlangen wie Löwen und 10 Giraffen weniger als Schlangen. Park B hat doppelt so viele Löwen wie Park A, 3-mal so viele Schlangen wie Park A und 20 Giraffen mehr als Park A. Wie viele Tiere hat Park B?',
        steps: ['Schlangen in Park A', 'Giraffen in Park A', 'Löwen in Park B', 'Schlangen in Park B', 'Giraffen in Park B', 'Alle Tiere in Park B'],
        unit: 'Tiere',
    },
};
