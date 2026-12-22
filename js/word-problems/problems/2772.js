// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2772.
export default {
    sums: ['2 x 60 = 120', '120 : 5 = 24', '24 : 8 = 3'],
    en: {
        text: 'Leo plays table tennis for 2 hours. He scores 1 point every 5 minutes. He wins a game each time he has 8 points. How many games does he win?',
        steps: ['Hours in minutes', 'Points he scores', '8 points win one game'],
        unit: 'games',
    },
    zh: {
        text: '利奥打了2个小时乒乓球。他每5分钟得1分，每得8分就赢一局。他赢了多少局？',
        steps: ['把小时换成分钟', '他得的分数', '每8分赢一局'],
        unit: '局',
    },
    es: {
        text: 'Leo juega al tenis de mesa durante 2 horas. Marca 1 punto cada 5 minutos. Gana un juego cada vez que suma 8 puntos. ¿Cuántos juegos gana?',
        steps: ['Las horas en minutos', 'Puntos que marca', '8 puntos ganan un juego'],
        unit: 'juegos',
    },
    hi: {
        text: 'लियो 2 घंटे टेबल टेनिस खेलता है। वह हर 5 मिनट में 1 अंक बनाता है। हर 8 अंक पर वह एक गेम जीतता है। वह कितने गेम जीतता है?',
        steps: ['घंटों को मिनट में बदलो', 'उसके अंक', '8 अंक से एक गेम'],
        unit: 'गेम',
    },
    ro: {
        text: 'Leo joacă tenis de masă 2 ore. Face 1 punct la fiecare 5 minute. Câștigă un joc de fiecare dată când adună 8 puncte. Câte jocuri câștigă?',
        steps: ['Orele în minute', 'Punctele făcute', '8 puncte câștigă un joc'],
        unit: 'jocuri',
    },
    de: {
        text: 'Leo spielt 2 Stunden Tischtennis. Er macht alle 5 Minuten 1 Punkt. Mit je 8 Punkten gewinnt er ein Spiel. Wie viele Spiele gewinnt er?',
        steps: ['Stunden in Minuten', 'Punkte, die er macht', '8 Punkte gewinnen ein Spiel'],
        unit: 'Spiele',
    },
};
