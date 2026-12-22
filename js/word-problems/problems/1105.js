// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1105.
export default {
    sums: ['900 : 4 x 3 = 675', '900 - 675 = 225', '225 : 9 x 5 = 125', '225 - 125 = 100', '100 - 80 = 20'],
    en: {
        text: '900 people buy a ticket for a concert. 3/4 of them come before it starts. 5/9 of the others come just after the first song. 80 more people come in the middle. The rest do not come at all. How many people do not come?',
        steps: ['People who come before the start', 'People who are not there yet', 'People who come after the first song', 'People who are still missing', 'People who do not come at all'],
        unit: 'people',
    },
    zh: {
        text: '900人买了音乐会的票。其中3/4的人在开始前到场。其余的人里，5/9在第一首歌后到场。中途又来了80人。剩下的人没有来。有多少人没有来？',
        steps: ['开始前到场的人', '还没到的人', '第一首歌后到场的人', '仍然没到的人', '没有来的人'],
        unit: '人',
    },
    es: {
        text: '900 personas compran una entrada para un concierto. 3/4 de ellas llegan antes de que empiece. 5/9 de las demás llegan justo después de la primera canción. Otras 80 personas llegan a la mitad. El resto no va. ¿Cuántas personas no van?',
        steps: ['Personas que llegan antes de empezar', 'Personas que aún no están', 'Personas que llegan tras la primera canción', 'Personas que todavía faltan', 'Personas que no van'],
        unit: 'personas',
    },
    hi: {
        text: '900 लोग एक संगीत कार्यक्रम का टिकट खरीदते हैं। उनमें से 3/4 लोग शुरू होने से पहले आते हैं। बाकी में से 5/9 पहले गाने के ठीक बाद आते हैं। बीच में 80 लोग और आते हैं। बाकी लोग आते ही नहीं। कितने लोग नहीं आते?',
        steps: ['पहले से आए लोग', 'जो अभी नहीं आए', 'पहले गाने के बाद आए लोग', 'जो अब भी नहीं आए', 'जो आते ही नहीं'],
        unit: 'लोग',
    },
    ro: {
        text: '900 de oameni cumpără bilet la un concert. 3/4 dintre ei vin înainte să înceapă. 5/9 dintre ceilalți vin imediat după primul cântec. Încă 80 de oameni vin pe la mijloc. Restul nu mai vin deloc. Câți oameni nu vin?',
        steps: ['Oamenii veniți înainte de început', 'Oamenii care nu au ajuns încă', 'Oamenii veniți după primul cântec', 'Oamenii care tot lipsesc', 'Oamenii care nu vin deloc'],
        unit: 'oameni',
    },
    de: {
        text: '900 Leute kaufen eine Karte für ein Konzert. 3/4 davon kommen, bevor es anfängt. 5/9 der anderen kommen kurz nach dem ersten Lied. Noch 80 Leute kommen in der Mitte. Der Rest kommt gar nicht. Wie viele Leute kommen nicht?',
        steps: ['Leute, die vor dem Anfang kommen', 'Leute, die noch nicht da sind', 'Leute, die nach dem ersten Lied kommen', 'Leute, die immer noch fehlen', 'Leute, die gar nicht kommen'],
        unit: 'Leute',
    },
};
