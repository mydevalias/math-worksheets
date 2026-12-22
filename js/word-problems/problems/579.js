// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 579.
export default {
    sums: ['60 - 35 = 25', '5 x 60 : 100 = 3', '5 - 3 = 2', '3 x 5 = 15', '2 x 4 = 8', '15 + 8 = 23', '25 - 23 = 2'],
    en: {
        text: 'Ben saves for a game that costs 60 dollars. He already has 35 dollars. Today he sells 5 fish. 60% of them are big fish for 5 dollars each. The others are small fish for 4 dollars each. How much money does he still need?',
        steps: ['Money he needs before today', 'Big fish', 'Small fish', 'Money for the big fish', 'Money for the small fish', 'Money he gets today', 'Money he still needs'],
        unit: 'dollars',
    },
    zh: {
        text: '本想存钱买一个60元的游戏，他已经有35元。今天他卖了5条鱼，其中60%是大鱼，每条5元，其余是小鱼，每条4元。他还差多少钱？',
        steps: ['今天以前还差的钱', '大鱼', '小鱼', '大鱼的钱', '小鱼的钱', '今天收到的钱', '还差的钱'],
        unit: '元',
    },
    es: {
        text: 'Ben ahorra para un juego que cuesta 60 euros. Ya tiene 35 euros. Hoy vende 5 peces. El 60% son peces grandes, a 5 euros cada uno. Los demás son pequeños, a 4 euros cada uno. ¿Cuánto dinero le falta todavía?',
        steps: ['Lo que le faltaba antes de hoy', 'Peces grandes', 'Peces pequeños', 'Dinero por los grandes', 'Dinero por los pequeños', 'Dinero que recibe hoy', 'Lo que le falta todavía'],
        unit: 'euros',
    },
    hi: {
        text: 'बेन 60 रुपये के एक खेल के लिए पैसे जोड़ता है। उसके पास 35 रुपये हैं। आज वह 5 मछलियाँ बेचता है। उनमें से 60% बड़ी हैं और 5-5 रुपये की हैं। बाकी छोटी हैं और 4-4 रुपये की हैं। उसे अब भी कितने रुपये चाहिए?',
        steps: ['आज से पहले इतने कम थे', 'बड़ी मछलियाँ', 'छोटी मछलियाँ', 'बड़ी मछलियों के रुपये', 'छोटी मछलियों के रुपये', 'आज मिले रुपये', 'अब भी इतने कम हैं'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Ben strânge bani pentru un joc care costă 60 de lei. Are deja 35 de lei. Azi vinde 5 pești. 60% dintre ei sunt pești mari, cu câte 5 lei. Ceilalți sunt mici, cu câte 4 lei. Câți lei îi mai trebuie?',
        steps: ['Cât îi lipsea înainte de azi', 'Peștii mari', 'Peștii mici', 'Banii pe peștii mari', 'Banii pe peștii mici', 'Banii primiți azi', 'Cât îi mai trebuie'],
        unit: 'lei',
    },
    de: {
        text: 'Ben spart für ein Spiel, das 60 Euro kostet. Er hat schon 35 Euro. Heute verkauft er 5 Fische. 60% davon sind große Fische für je 5 Euro. Die anderen sind kleine Fische für je 4 Euro. Wie viel Geld fehlt ihm noch?',
        steps: ['Geld, das vor heute fehlte', 'Große Fische', 'Kleine Fische', 'Geld für die großen Fische', 'Geld für die kleinen Fische', 'Geld, das er heute bekommt', 'Geld, das noch fehlt'],
        unit: 'Euro',
    },
};
