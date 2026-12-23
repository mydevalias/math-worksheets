// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 703.
export default {
    sums: ['7 x 3 = 21', '7 + 21 = 28', '55 - 28 = 27'],
    en: {
        text: 'Eva has 55 dollars. She buys a T-shirt for 7 dollars. Then she buys a game that costs 3 times as much as the T-shirt. How much money does she have left?',
        steps: ['Price of the game', 'Both together', 'Money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '伊娃有55元。她买了一件7元的T恤，又买了一个游戏，价钱是T恤的3倍。她还剩多少钱？',
        steps: ['游戏的价钱', '两样一共', '剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'Eva tiene 55 euros. Compra una camiseta de 7 euros. Luego compra un juego que cuesta 3 veces más que la camiseta. ¿Cuánto dinero le queda?',
        steps: ['Precio del juego', 'Las dos cosas juntas', 'Dinero que queda'],
        unit: 'euros',
    },
    hi: {
        text: 'ईवा के पास 55 रुपये हैं। वह 7 रुपये की टी-शर्ट खरीदती है। फिर वह एक खेल खरीदती है, जिसका दाम टी-शर्ट का 3 गुना है। उसके पास कितने रुपये बचे?',
        steps: ['खेल का दाम', 'दोनों मिलाकर', 'बचे हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Eva are 55 de lei. Cumpără un tricou de 7 lei. Apoi cumpără un joc care costă de 3 ori mai mult decât tricoul. Câți lei îi rămân?',
        steps: ['Prețul jocului', 'Amândouă împreună', 'Banii rămași'],
        unit: 'lei',
    },
    de: {
        text: 'Eva hat 55 Euro. Sie kauft ein T-Shirt für 7 Euro. Dann kauft sie ein Spiel, das 3-mal so viel kostet wie das T-Shirt. Wie viel Geld bleibt ihr?',
        steps: ['Preis des Spiels', 'Beides zusammen', 'Geld, das bleibt'],
        unit: 'Euro',
    },
};
