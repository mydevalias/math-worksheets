// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1766.
export default {
    sums: ['6 x 3 = 18', '18 x 3 = 54', '13 - 2 = 11', '11 + 9 = 20', '54 - 20 = 34'],
    en: {
        text: 'A mother bird has 6 babies. Each baby eats 3 worms a day. The father catches 9 worms. The mother catches 13 worms, but 2 of them are stolen. How many more worms do they need to feed the babies for 3 days?',
        steps: ['Worms for one day', 'Worms for 3 days', 'Worms the mother still has', 'Worms both parents have', 'Worms that are missing'],
        unit: 'worms',
    },
    zh: {
        text: '鸟妈妈有6只小鸟，每只小鸟每天吃3条虫子。鸟爸爸抓了9条，鸟妈妈抓了13条，但有2条被偷走了。要喂小鸟3天，它们还需要多少条虫子？',
        steps: ['一天要的虫子', '3天要的虫子', '鸟妈妈还有的虫子', '爸爸妈妈一共有的', '还缺的虫子'],
        unit: '条虫子',
    },
    es: {
        text: 'Una mamá pájaro tiene 6 crías. Cada cría come 3 gusanos al día. El padre atrapa 9 gusanos. La madre atrapa 13, pero le roban 2. ¿Cuántos gusanos más necesitan para alimentar a las crías 3 días?',
        steps: ['Gusanos para un día', 'Gusanos para 3 días', 'Los que le quedan a la madre', 'Los que tienen los dos', 'Gusanos que faltan'],
        unit: 'gusanos',
    },
    hi: {
        text: 'एक चिड़िया के 6 बच्चे हैं। हर बच्चा रोज़ 3 कीड़े खाता है। पापा चिड़िया 9 कीड़े पकड़ता है। माँ 13 कीड़े पकड़ती है, पर 2 चोरी हो जाते हैं। बच्चों को 3 दिन खिलाने के लिए और कितने कीड़े चाहिए?',
        steps: ['एक दिन के कीड़े', '3 दिन के कीड़े', 'माँ के पास बचे कीड़े', 'दोनों के पास मिलाकर', 'इतने कीड़े कम हैं'],
        unit: 'कीड़े',
    },
    ro: {
        text: 'O pasăre are 6 pui. Fiecare pui mănâncă 3 viermi pe zi. Tatăl prinde 9 viermi. Mama prinde 13, dar 2 îi sunt furați. De câți viermi mai au nevoie ca să hrănească puii 3 zile?',
        steps: ['Viermii pentru o zi', 'Viermii pentru 3 zile', 'Viermii rămași mamei', 'Viermii celor doi părinți', 'Viermii care lipsesc'],
        unit: 'viermi',
    },
    de: {
        text: 'Eine Vogelmutter hat 6 Junge. Jedes Junge frisst 3 Würmer am Tag. Der Vater fängt 9 Würmer. Die Mutter fängt 13 Würmer, aber 2 davon werden gestohlen. Wie viele Würmer brauchen sie noch, um die Jungen 3 Tage lang zu füttern?',
        steps: ['Würmer für einen Tag', 'Würmer für 3 Tage', 'Würmer, die die Mutter noch hat', 'Würmer von beiden Eltern', 'Würmer, die fehlen'],
        unit: 'Würmer',
    },
};
