// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2744.
export default {
    sums: ['2000 x 90 : 100 = 1800', '50 x 80 : 100 = 40', '50 - 40 = 10', '1800 x 10 = 18000', '18000 - 15000 = 3000'],
    en: {
        text: 'A shop closes and sells its 2000 things. Each thing cost 50 dollars, but now it is 80% cheaper. The shop sells 90% of the things. Then it pays back 15000 dollars to the bank. How much money is left?',
        steps: ['Things it sells', '80% of 50 dollars', 'New price of one thing', 'Money it gets', 'Money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '一家商店要关门，把2000件东西都拿出来卖。每件原价50元，现在便宜80%。商店卖出了90%的东西，然后还给银行15000元。还剩多少钱？',
        steps: ['卖出的件数', '50元的80%', '一件的新价钱', '收到的钱', '剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'Una tienda cierra y vende sus 2000 cosas. Cada una costaba 50 euros, pero ahora está un 80% más barata. La tienda vende el 90% de las cosas. Luego devuelve 15000 euros al banco. ¿Cuánto dinero queda?',
        steps: ['Cosas que vende', 'El 80% de 50 euros', 'Precio nuevo de una cosa', 'Dinero que recibe', 'Dinero que queda'],
        unit: 'euros',
    },
    hi: {
        text: 'एक दुकान बंद हो रही है और अपनी 2000 चीज़ें बेच रही है। हर चीज़ 50 रुपये की थी, पर अब 80% सस्ती है। दुकान 90% चीज़ें बेच देती है। फिर वह बैंक को 15000 रुपये लौटाती है। कितने रुपये बचे?',
        steps: ['बिकी हुई चीज़ें', '50 रुपये का 80%', 'एक चीज़ का नया दाम', 'मिले हुए रुपये', 'बचे हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un magazin se închide și își vinde cele 2000 de obiecte. Un obiect costa 50 de lei, dar acum este cu 80% mai ieftin. Magazinul vinde 90% din obiecte. Apoi dă înapoi băncii 15000 de lei. Câți lei rămân?',
        steps: ['Obiectele vândute', '80% din 50 de lei', 'Prețul nou al unui obiect', 'Banii primiți', 'Banii rămași'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Laden schließt und verkauft seine 2000 Sachen. Jede Sache hat 50 Euro gekostet, aber jetzt ist sie 80% billiger. Der Laden verkauft 90% der Sachen. Dann zahlt er der Bank 15000 Euro zurück. Wie viel Geld bleibt übrig?',
        steps: ['Verkaufte Sachen', '80% von 50 Euro', 'Neuer Preis einer Sache', 'Geld, das er bekommt', 'Geld, das übrig bleibt'],
        unit: 'Euro',
    },
};
