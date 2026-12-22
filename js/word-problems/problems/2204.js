// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2204.
export default {
    sums: ['4 + 3 = 7', '20 - 7 = 13'],
    en: {
        text: 'Ben had 20 eggs. He ate 4 eggs in the morning and 3 in the afternoon. How many eggs are left?',
        steps: ['Eggs he ate', 'Take them away'],
        unit: 'eggs',
    },
    zh: {
        text: '本有20个鸡蛋。他上午吃了4个，下午吃了3个。还剩多少个鸡蛋？',
        steps: ['吃掉的鸡蛋', '从总数里减去'],
        unit: '个鸡蛋',
    },
    es: {
        text: 'Ben tenía 20 huevos. Se comió 4 por la mañana y 3 por la tarde. ¿Cuántos huevos quedan?',
        steps: ['Huevos que se comió', 'Réstalos'],
        unit: 'huevos',
    },
    hi: {
        text: 'बेन के पास 20 अंडे थे। उसने सुबह 4 और दोपहर में 3 अंडे खाए। कितने अंडे बचे?',
        steps: ['खाए हुए अंडे', 'उन्हें घटाओ'],
        unit: 'अंडे',
    },
    ro: {
        text: 'Ben avea 20 de ouă. A mâncat 4 dimineața și 3 după-amiaza. Câte ouă au rămas?',
        steps: ['Ouăle mâncate', 'Scade-le'],
        unit: 'ouă',
    },
    de: {
        text: 'Ben hatte 20 Eier. Er aß 4 Eier am Morgen und 3 am Nachmittag. Wie viele Eier sind übrig?',
        steps: ['Eier, die er gegessen hat', 'Davon abziehen'],
        unit: 'Eier',
    },
};
