// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6076.
export default {
    sums: ['2 x 20 = 40', '40 x 8 = 320', '320 x 7 = 2240'],
    en: {
        text: 'A museum has 2 guards. Each guard gets 20 dollars an hour and works 8 hours a day, 7 days a week. How much does the museum pay both guards in a week?',
        steps: ['Both guards in one hour', 'Both guards in one day', 'Both guards in a week'],
        unit: 'dollars',
    },
    zh: {
        text: '博物馆有2名保安，每人每小时20元，每天工作8个小时，每周7天。博物馆一周要付给两名保安多少钱？',
        steps: ['两人一小时', '两人一天', '两人一周'],
        unit: '元',
    },
    es: {
        text: 'Un museo tiene 2 guardias. Cada uno recibe 20 euros por hora y trabaja 8 horas al día, 7 días por semana. ¿Cuánto paga el museo a los dos en una semana?',
        steps: ['Los dos en una hora', 'Los dos en un día', 'Los dos en una semana'],
        unit: 'euros',
    },
    hi: {
        text: 'एक संग्रहालय में 2 पहरेदार हैं। हर एक को एक घंटे के 20 रुपये मिलते हैं और वह रोज़ 8 घंटे, हफ़्ते में 7 दिन काम करता है। संग्रहालय एक हफ़्ते में दोनों को कितने रुपये देता है?',
        steps: ['दोनों एक घंटे में', 'दोनों एक दिन में', 'दोनों एक हफ़्ते में'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un muzeu are 2 paznici. Fiecare primește 20 de lei pe oră și lucrează 8 ore pe zi, 7 zile pe săptămână. Câți lei plătește muzeul celor doi într-o săptămână?',
        steps: ['Amândoi într-o oră', 'Amândoi într-o zi', 'Amândoi într-o săptămână'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Museum hat 2 Wachleute. Jeder bekommt 20 Euro pro Stunde und arbeitet 8 Stunden am Tag, 7 Tage in der Woche. Wie viel zahlt das Museum beiden in einer Woche?',
        steps: ['Beide in einer Stunde', 'Beide an einem Tag', 'Beide in einer Woche'],
        unit: 'Euro',
    },
};
