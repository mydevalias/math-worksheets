// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3636.
export default {
    sums: ['12 - 3 - 2 = 7', '3 x 4 = 12', '2 x 2 = 4', '37 - 12 - 4 = 21', '21 : 7 = 3'],
    en: {
        text: 'Max pays 37 dollars for 12 notebooks. 3 are red and cost 4 dollars each. 2 are green and cost 2 dollars each. All the others are blue. How much does one blue notebook cost?',
        steps: ['Blue notebooks', 'Money for the red ones', 'Money for the green ones', 'Money for the blue ones', 'One blue notebook'],
        unit: 'dollars',
    },
    zh: {
        text: '马克斯用37元买了12本笔记本。3本红色的，每本4元；2本绿色的，每本2元；其余的都是蓝色的。一本蓝色笔记本多少钱？',
        steps: ['蓝色笔记本的本数', '红色的钱', '绿色的钱', '蓝色的钱', '一本蓝色笔记本'],
        unit: '元',
    },
    es: {
        text: 'Max paga 37 euros por 12 cuadernos. 3 son rojos y cuestan 4 euros cada uno. 2 son verdes y cuestan 2 euros cada uno. Todos los demás son azules. ¿Cuánto cuesta un cuaderno azul?',
        steps: ['Cuadernos azules', 'Dinero por los rojos', 'Dinero por los verdes', 'Dinero por los azules', 'Un cuaderno azul'],
        unit: 'euros',
    },
    hi: {
        text: 'मैक्स 12 कॉपियों के 37 रुपये देता है। 3 लाल हैं, 4-4 रुपये की। 2 हरी हैं, 2-2 रुपये की। बाकी सब नीली हैं। एक नीली कॉपी कितने की है?',
        steps: ['नीली कॉपियाँ', 'लाल कॉपियों के रुपये', 'हरी कॉपियों के रुपये', 'नीली कॉपियों के रुपये', 'एक नीली कॉपी'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Max plătește 37 de lei pentru 12 caiete. 3 sunt roșii și costă câte 4 lei. 2 sunt verzi și costă câte 2 lei. Toate celelalte sunt albastre. Cât costă un caiet albastru?',
        steps: ['Caietele albastre', 'Banii pe cele roșii', 'Banii pe cele verzi', 'Banii pe cele albastre', 'Un caiet albastru'],
        unit: 'lei',
    },
    de: {
        text: 'Max bezahlt 37 Euro für 12 Hefte. 3 sind rot und kosten je 4 Euro. 2 sind grün und kosten je 2 Euro. Alle anderen sind blau. Wie viel kostet ein blaues Heft?',
        steps: ['Blaue Hefte', 'Geld für die roten', 'Geld für die grünen', 'Geld für die blauen', 'Ein blaues Heft'],
        unit: 'Euro',
    },
};
