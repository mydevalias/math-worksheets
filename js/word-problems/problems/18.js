// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 18.
export default {
    sums: ['4 + 6 = 10', '26 - 10 = 16', '2 x 6 = 12', '15 - 12 = 3', '16 + 3 + 24 = 43'],
    en: {
        text: 'A box has 26 red hats, 15 green hats and 24 yellow hats. Leo takes 4 red hats. Tom takes 6 red hats and twice as many green hats as red ones. How many hats are left in the box?',
        steps: ['Red hats they take', 'Red hats that are left', 'Green hats Tom takes', 'Green hats that are left', 'All the hats that are left'],
        unit: 'hats',
    },
    zh: {
        text: '箱子里有26顶红帽子、15顶绿帽子和24顶黄帽子。利奥拿走4顶红帽子。汤姆拿走6顶红帽子，拿走的绿帽子是他拿的红帽子的两倍。箱子里还剩多少顶帽子？',
        steps: ['拿走的红帽子', '剩下的红帽子', '汤姆拿走的绿帽子', '剩下的绿帽子', '一共剩下的帽子'],
        unit: '顶帽子',
    },
    es: {
        text: 'Una caja tiene 26 gorros rojos, 15 verdes y 24 amarillos. Leo coge 4 rojos. Tom coge 6 rojos y el doble de verdes que de rojos. ¿Cuántos gorros quedan en la caja?',
        steps: ['Rojos que cogen', 'Rojos que quedan', 'Verdes que coge Tom', 'Verdes que quedan', 'Todos los que quedan'],
        unit: 'gorros',
    },
    hi: {
        text: 'एक डिब्बे में 26 लाल, 15 हरी और 24 पीली टोपियाँ हैं। लियो 4 लाल टोपियाँ लेता है। टॉम 6 लाल टोपियाँ और उनसे दुगुनी हरी टोपियाँ लेता है। डिब्बे में कितनी टोपियाँ बचीं?',
        steps: ['ली हुई लाल टोपियाँ', 'बची हुई लाल टोपियाँ', 'टॉम की ली हुई हरी टोपियाँ', 'बची हुई हरी टोपियाँ', 'सारी बची हुई टोपियाँ'],
        unit: 'टोपियाँ',
    },
    ro: {
        text: 'O cutie are 26 de căciuli roșii, 15 verzi și 24 galbene. Leo ia 4 roșii. Tom ia 6 roșii și de două ori mai multe verzi decât roșii. Câte căciuli rămân în cutie?',
        steps: ['Roșiile luate', 'Roșiile rămase', 'Verzile luate de Tom', 'Verzile rămase', 'Toate cele rămase'],
        unit: 'căciuli',
    },
    de: {
        text: 'In einer Kiste sind 26 rote Hüte, 15 grüne Hüte und 24 gelbe Hüte. Leo nimmt 4 rote Hüte. Tom nimmt 6 rote Hüte und doppelt so viele grüne Hüte wie rote. Wie viele Hüte sind noch in der Kiste?',
        steps: ['Rote Hüte, die sie nehmen', 'Rote Hüte, die übrig sind', 'Grüne Hüte, die Tom nimmt', 'Grüne Hüte, die übrig sind', 'Alle Hüte, die übrig sind'],
        unit: 'Hüte',
    },
};
