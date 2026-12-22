// Retold from "The Canterbury Puzzles" by H. E. Dudeney (1907), puzzle 57. Public domain.
export default {
    answer: 101,
    en: {
        text: 'A farmhand takes geese to market. He sells half of them and half a goose more; then a third of the rest and a third of a goose more; then a quarter of the rest and three quarters of a goose more; then a fifth of the rest and a fifth of a goose more. No goose is ever cut, and 19 geese come back home. How many geese went to market?',
        unit: 'geese',
        steps: [
            'Work backwards. Before the last sale he had N with N - (N + 1) : 5 = 19: N = 24 (he sold 5).',
            'Before that: M - (M + 3) : 4 = 24 gives M = 33 (he sold 9).',
            'Before that: 33 is left from K - (K + 1) : 3, so K = 50 (he sold 17). And 50 is left from 101 (he sold 51).',
            '101 geese.',
        ],
    },
    zh: {
        text: '一个农场工人把鹅带到集市上。他先卖了一半再多半只；然后卖了剩下的三分之一再多三分之一只；然后卖了剩下的四分之一再多四分之三只；然后卖了剩下的五分之一再多五分之一只。从来没有切开一只鹅，最后19只鹅被带回家。一共带了多少只鹅去集市？',
        unit: '只',
        steps: [
            '倒着算。最后一次卖之前有 N 只，N - (N + 1) : 5 = 19：N = 24（卖了5只）。',
            '再往前：M - (M + 3) : 4 = 24，得 M = 33（卖了9只）。',
            '再往前：33 是 K - (K + 1) : 3 剩下的，所以 K = 50（卖了17只）。50 是从101剩下的（卖了51只）。',
            '101只。',
        ],
    },
    es: {
        text: 'Un mozo de granja lleva gansos al mercado. Vende la mitad y medio ganso más; luego un tercio del resto y un tercio de ganso más; luego un cuarto del resto y tres cuartos de ganso más; luego un quinto del resto y un quinto de ganso más. Nunca se corta ningún ganso, y vuelven a casa 19 gansos. ¿Cuántos gansos fueron al mercado?',
        unit: 'gansos',
        steps: [
            'Hacia atrás. Antes de la última venta tenía N con N - (N + 1) : 5 = 19: N = 24 (vendió 5).',
            'Antes: M - (M + 3) : 4 = 24 da M = 33 (vendió 9).',
            'Antes: 33 quedan de K - (K + 1) : 3, así que K = 50 (vendió 17). Y 50 quedan de 101 (vendió 51).',
            '101 gansos.',
        ],
    },
    hi: {
        text: 'एक खेतिहर मज़दूर हंसों को बाज़ार ले जाता है। वह आधे हंस और आधा हंस और बेचता है; फिर बाकी का एक-तिहाई और एक-तिहाई हंस और; फिर बाकी का एक-चौथाई और तीन-चौथाई हंस और; फिर बाकी का पाँचवाँ हिस्सा और पाँचवाँ हिस्सा हंस और। कोई हंस कभी काटा नहीं जाता, और 19 हंस घर लौटते हैं। कितने हंस बाज़ार गए थे?',
        unit: 'हंस',
        steps: [
            'उल्टा चलो। आख़िरी बिक्री से पहले N थे, N - (N + 1) : 5 = 19: N = 24 (5 बिके)।',
            'उससे पहले: M - (M + 3) : 4 = 24 से M = 33 (9 बिके)।',
            'उससे पहले: 33, K - (K + 1) : 3 से बचते हैं, तो K = 50 (17 बिके)। और 50, 101 से बचते हैं (51 बिके)।',
            '101 हंस।',
        ],
    },
    ro: {
        text: 'Un argat duce gâște la târg. Vinde jumătate din ele și încă o jumătate de gâscă; apoi o treime din rest și încă o treime de gâscă; apoi un sfert din rest și încă trei sferturi de gâscă; apoi o cincime din rest și încă o cincime de gâscă. Nicio gâscă nu e tăiată, iar 19 gâște se întorc acasă. Câte gâște au plecat la târg?',
        unit: 'gâște',
        steps: [
            'Mergi înapoi. Înainte de ultima vânzare avea N, cu N - (N + 1) : 5 = 19: N = 24 (a vândut 5).',
            'Înainte: M - (M + 3) : 4 = 24 dă M = 33 (a vândut 9).',
            'Înainte: 33 rămân din K - (K + 1) : 3, deci K = 50 (a vândut 17). Iar 50 rămân din 101 (a vândut 51).',
            '101 gâște.',
        ],
    },
    de: {
        text: 'Ein Knecht bringt Gänse zum Markt. Er verkauft die Hälfte und eine halbe Gans dazu; dann ein Drittel vom Rest und eine Drittel Gans dazu; dann ein Viertel vom Rest und drei Viertel Gans dazu; dann ein Fünftel vom Rest und eine Fünftel Gans dazu. Keine Gans wird je zerteilt, und 19 Gänse kommen wieder nach Hause. Wie viele Gänse gingen auf den Markt?',
        unit: 'Gänse',
        steps: [
            'Rückwärts rechnen. Vor dem letzten Verkauf hatte er N, mit N - (N + 1) : 5 = 19: N = 24 (5 verkauft).',
            'Davor: M - (M + 3) : 4 = 24 ergibt M = 33 (9 verkauft).',
            'Davor: 33 bleiben von K - (K + 1) : 3, also K = 50 (17 verkauft). Und 50 bleiben von 101 (51 verkauft).',
            '101 Gänse.',
        ],
    },
};
