// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4478.
export default {
    sums: ['20 : 4 x 3 = 15', '20 - 15 = 5', '5 : 5 x 3 = 3', '5 - 3 = 2', '10 x 2 = 20'],
    en: {
        text: 'Ana bakes 10 trays with 20 cookies on each. From every tray she sells 3/4 of the cookies. She puts 3/5 of the rest into a box and gives the others to friends. How many cookies does she give to friends?',
        steps: ['Sold from one tray', 'Left from one tray', 'Put into the box from one tray', 'For friends from one tray', 'For friends from all the trays'],
        unit: 'cookies',
    },
    zh: {
        text: '安娜烤了10盘饼干，每盘20块。每盘她卖掉3/4，把剩下的3/5放进盒子，其余的送给朋友。她一共送给朋友多少块饼干？',
        steps: ['一盘卖掉的', '一盘剩下的', '一盘放进盒子的', '一盘送给朋友的', '所有盘送给朋友的'],
        unit: '块饼干',
    },
    es: {
        text: 'Ana hornea 10 bandejas de 20 galletas cada una. De cada bandeja vende 3/4 de las galletas. Guarda 3/5 del resto en una caja y regala las demás a sus amigos. ¿Cuántas galletas regala?',
        steps: ['Vendidas de una bandeja', 'Las que quedan de una bandeja', 'Guardadas en la caja', 'Regaladas de una bandeja', 'Regaladas de todas las bandejas'],
        unit: 'galletas',
    },
    hi: {
        text: 'आना 10 ट्रे में 20-20 बिस्कुट बनाती है। हर ट्रे में से वह 3/4 बिस्कुट बेचती है। बाकी का 3/5 वह एक डिब्बे में रखती है और शेष दोस्तों को देती है। वह दोस्तों को कुल कितने बिस्कुट देती है?',
        steps: ['एक ट्रे से बेचे हुए', 'एक ट्रे में बचे हुए', 'एक ट्रे से डिब्बे में रखे', 'एक ट्रे से दोस्तों को', 'सारी ट्रे से दोस्तों को'],
        unit: 'बिस्कुट',
    },
    ro: {
        text: 'Ana coace 10 tăvi cu câte 20 de biscuiți. Din fiecare tavă vinde 3/4 din biscuiți. Pune 3/5 din rest într-o cutie, iar pe ceilalți îi dă prietenilor. Câți biscuiți dă prietenilor?',
        steps: ['Vânduți dintr-o tavă', 'Rămași dintr-o tavă', 'Puși în cutie dintr-o tavă', 'Pentru prieteni dintr-o tavă', 'Pentru prieteni din toate tăvile'],
        unit: 'biscuiți',
    },
    de: {
        text: 'Ana backt 10 Bleche mit je 20 Keksen. Von jedem Blech verkauft sie 3/4 der Kekse. Sie legt 3/5 vom Rest in eine Dose und gibt die anderen Freunden. Wie viele Kekse gibt sie Freunden?',
        steps: ['Von einem Blech verkauft', 'Von einem Blech übrig', 'Von einem Blech in die Dose', 'Von einem Blech für Freunde', 'Von allen Blechen für Freunde'],
        unit: 'Kekse',
    },
};
