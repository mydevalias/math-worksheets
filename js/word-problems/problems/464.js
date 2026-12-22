// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 464.
export default {
    sums: ['12 : 3 = 4', '4 x 30 = 120', '12 : 2 = 6', '6 x 30 = 180', '120 + 180 = 300', '300 : 60 = 5'],
    en: {
        text: 'Leo makes 12 pizzas. He needs 30 minutes to make dough for 3 pizzas. Then the pizzas bake for 30 minutes, but only 2 fit in the oven at once. He makes all the dough first and then bakes. How many hours does he need?',
        steps: ['How many times he makes dough', 'Minutes for the dough', 'How many times he uses the oven', 'Minutes for the baking', 'All the minutes', 'The same in hours'],
        unit: 'hours',
    },
    zh: {
        text: '利奥要做12个比萨。做3个比萨的面团要30分钟。比萨要烤30分钟，烤箱一次只能放2个。他先做好所有面团再烤。他一共需要多少个小时？',
        steps: ['做几次面团', '做面团的分钟数', '烤几次', '烤的分钟数', '一共的分钟数', '换成小时'],
        unit: '小时',
    },
    es: {
        text: 'Leo hace 12 pizzas. Necesita 30 minutos para hacer masa para 3 pizzas. Luego se hornean 30 minutos, pero solo caben 2 a la vez. Primero hace toda la masa y después hornea. ¿Cuántas horas necesita?',
        steps: ['Cuántas veces hace masa', 'Minutos para la masa', 'Cuántas veces usa el horno', 'Minutos de horno', 'Todos los minutos', 'Lo mismo en horas'],
        unit: 'horas',
    },
    hi: {
        text: 'लियो 12 पिज़्ज़ा बनाता है। 3 पिज़्ज़ा का आटा गूँधने में 30 मिनट लगते हैं। फिर पिज़्ज़ा 30 मिनट पकते हैं, पर ओवन में एक बार में केवल 2 आते हैं। वह पहले सारा आटा गूँधता है, फिर पकाता है। उसे कितने घंटे लगेंगे?',
        steps: ['आटा कितनी बार गूँधेगा', 'आटे के मिनट', 'ओवन कितनी बार भरेगा', 'पकाने के मिनट', 'सारे मिनट', 'यही घंटों में'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Leo face 12 pizze. Are nevoie de 30 de minute ca să facă aluat pentru 3 pizze. Apoi pizzele se coc 30 de minute, dar în cuptor încap doar 2 odată. Face întâi tot aluatul și apoi coace. De câte ore are nevoie?',
        steps: ['De câte ori face aluat', 'Minutele pentru aluat', 'De câte ori folosește cuptorul', 'Minutele de copt', 'Toate minutele', 'Același timp în ore'],
        unit: 'ore',
    },
    de: {
        text: 'Leo macht 12 Pizzen. Er braucht 30 Minuten, um Teig für 3 Pizzen zu machen. Dann backen die Pizzen 30 Minuten, aber in den Ofen passen nur 2 auf einmal. Er macht zuerst den ganzen Teig und backt dann. Wie viele Stunden braucht er?',
        steps: ['Wie oft er Teig macht', 'Minuten für den Teig', 'Wie oft er den Ofen benutzt', 'Minuten zum Backen', 'Alle Minuten', 'Das Gleiche in Stunden'],
        unit: 'Stunden',
    },
};
