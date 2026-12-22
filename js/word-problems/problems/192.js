// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 192.
export default {
    sums: ['3 x 4 x 3 = 36', '3 x 2 x 3 = 18', '100 - 36 = 64', '50 - 18 = 32', '64 + 32 = 96'],
    en: {
        text: 'In a forest there are 100 mice and 50 rabbits. 3 foxes come. Each fox catches 4 mice and 2 rabbits every week. How many mice and rabbits are left after 3 weeks?',
        steps: ['Mice that are caught', 'Rabbits that are caught', 'Mice that are left', 'Rabbits that are left', 'Both together'],
        unit: 'animals',
    },
    zh: {
        text: '森林里有100只老鼠和50只兔子。来了3只狐狸，每只狐狸每周抓4只老鼠和2只兔子。3周后老鼠和兔子一共还剩多少只？',
        steps: ['被抓的老鼠', '被抓的兔子', '剩下的老鼠', '剩下的兔子', '一共剩下的'],
        unit: '只',
    },
    es: {
        text: 'En un bosque hay 100 ratones y 50 conejos. Llegan 3 zorros. Cada zorro caza 4 ratones y 2 conejos por semana. ¿Cuántos ratones y conejos quedan después de 3 semanas?',
        steps: ['Ratones cazados', 'Conejos cazados', 'Ratones que quedan', 'Conejos que quedan', 'Los dos juntos'],
        unit: 'animales',
    },
    hi: {
        text: 'एक जंगल में 100 चूहे और 50 खरगोश हैं। वहाँ 3 लोमड़ियाँ आती हैं। हर लोमड़ी हर हफ़्ते 4 चूहे और 2 खरगोश पकड़ती है। 3 हफ़्ते बाद कुल कितने चूहे और खरगोश बचे?',
        steps: ['पकड़े गए चूहे', 'पकड़े गए खरगोश', 'बचे हुए चूहे', 'बचे हुए खरगोश', 'दोनों मिलाकर'],
        unit: 'जानवर',
    },
    ro: {
        text: 'Într-o pădure sunt 100 de șoareci și 50 de iepuri. Vin 3 vulpi. Fiecare vulpe prinde 4 șoareci și 2 iepuri pe săptămână. Câți șoareci și iepuri rămân după 3 săptămâni?',
        steps: ['Șoarecii prinși', 'Iepurii prinși', 'Șoarecii rămași', 'Iepurii rămași', 'Toți împreună'],
        unit: 'animale',
    },
    de: {
        text: 'In einem Wald leben 100 Mäuse und 50 Kaninchen. Es kommen 3 Füchse. Jeder Fuchs fängt jede Woche 4 Mäuse und 2 Kaninchen. Wie viele Mäuse und Kaninchen sind nach 3 Wochen übrig?',
        steps: ['Gefangene Mäuse', 'Gefangene Kaninchen', 'Mäuse, die übrig sind', 'Kaninchen, die übrig sind', 'Beide zusammen'],
        unit: 'Tiere',
    },
};
