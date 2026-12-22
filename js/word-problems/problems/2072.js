// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2072.
export default {
    sums: ['2 x 8 = 16', '60 - 16 = 44', '10 : 5 = 2', '44 : 2 = 22'],
    en: {
        text: 'Eva jumps with a rope. She makes 5 jumps in 10 seconds. In one minute, which is 60 seconds, she stops 2 times for 8 seconds each. How many jumps does she make in that minute?',
        steps: ['Seconds she stops', 'Seconds she jumps', 'Seconds for one jump', 'Jumps in the minute'],
        unit: 'jumps',
    },
    zh: {
        text: '伊娃在跳绳，10秒跳5下。在一分钟，也就是60秒里，她停了2次，每次8秒。这一分钟里她跳了多少下？',
        steps: ['停下的秒数', '跳绳的秒数', '跳一下的秒数', '这一分钟跳的次数'],
        unit: '下',
    },
    es: {
        text: 'Eva salta a la comba. Da 5 saltos en 10 segundos. En un minuto, que son 60 segundos, se para 2 veces, 8 segundos cada vez. ¿Cuántos saltos da en ese minuto?',
        steps: ['Segundos que se para', 'Segundos que salta', 'Segundos para un salto', 'Saltos en el minuto'],
        unit: 'saltos',
    },
    hi: {
        text: 'ईवा रस्सी कूदती है। वह 10 सेकंड में 5 छलाँगें लगाती है। एक मिनट यानी 60 सेकंड में वह 2 बार रुकती है, हर बार 8 सेकंड। उस मिनट में वह कितनी छलाँगें लगाती है?',
        steps: ['रुकने के सेकंड', 'कूदने के सेकंड', 'एक छलाँग के सेकंड', 'उस मिनट की छलाँगें'],
        unit: 'छलाँगें',
    },
    ro: {
        text: 'Eva sare coarda. Face 5 sărituri în 10 secunde. Într-un minut, adică în 60 de secunde, se oprește de 2 ori, câte 8 secunde. Câte sărituri face în acel minut?',
        steps: ['Secundele în care se oprește', 'Secundele în care sare', 'Secundele pentru o săritură', 'Săriturile din acel minut'],
        unit: 'sărituri',
    },
    de: {
        text: 'Eva springt Seil. Sie macht 5 Sprünge in 10 Sekunden. In einer Minute, das sind 60 Sekunden, macht sie 2-mal je 8 Sekunden Pause. Wie viele Sprünge macht sie in dieser Minute?',
        steps: ['Sekunden Pause', 'Sekunden, in denen sie springt', 'Sekunden für einen Sprung', 'Sprünge in der Minute'],
        unit: 'Sprünge',
    },
};
