export default {
    pageTitle: 'So löst du es',
    back: 'Zurück zu den Arbeitsblättern',
    signs: 'Auf unseren Blättern bedeutet x „mal“ und : bedeutet „geteilt durch“.',
    watchOut: 'Pass auf!',
    tryIt: 'Jetzt du',
    showSolution: 'Lösung zeigen',
    another: 'Noch eine',
    topics: {
        expressions: {
            title: 'Was rechne ich zuerst?',
            idea: 'Socken kommen vor den Schuhen. Auch Rechnungen haben eine Reihenfolge: zuerst die Klammern, dann x und :, zuletzt + und -. Sind zwei gleich stark, rechne von links nach rechts.',
            examples: [
                ['Zuerst die Klammer. Sie sagt: „Mach mich zuerst!“', 'Dann x und :', 'Zuletzt + und -'],
                ['Viele Klammern? Fang mit der kleinsten an, der in der Mitte: ( )', 'Dann die Klammer darum herum: [ ]. Auch darin kommt x vor -', 'Dann die größte Klammer: { }', 'Jetzt sind keine Klammern mehr da. Rechne zu Ende!'],
                ['Eine kleine 2 bedeutet: die Zahl mal sich selbst.', 'Eine kleine 3 bedeutet: nimm die Zahl dreimal und rechne mal.', '√ fragt: Welche Zahl mal sich selbst ergibt 9? Es ist 3. Das kommt vor x und :'],
            ],
            watch: 'Fang nicht einfach links an! Hier kommt 4 x 5 zuerst.',
        },
        equations: {
            title: 'Finde die geheime Zahl a',
            idea: 'Der Buchstabe a ist eine Zahl, die sich versteckt. Um sie zu finden, gehst du rückwärts und machst jeden Schritt rückgängig. + und - heben sich auf. x und : heben sich auf.',
            examples: [
                ['Der letzte Schritt war + 5. Mach ihn rückgängig: nimm 5 weg.', 'Davor kam x 3. Mach es rückgängig: teile durch 3. Gefunden, a ist 7!', 'Probe: Setz 7 für a ein. Es stimmt!'],
            ],
            watch: 'Hier ist a der Teil, der weggenommen wurde. Also nicht plus rechnen! Rechne 20 - 8.',
        },
        remainder: {
            title: 'Teilen mit Rest',
            idea: 'Du hast 47 Bonbons und 5 Freunde. Jeder bekommt gleich viele. Vielleicht bleiben ein paar Bonbons übrig.',
            examples: [
                ['Gib jedem 9. Das sind 45 Bonbons. 10 für jeden wären 50: zu viele!', 'Zähl, was übrig bleibt: 2 Bonbons.', 'Schreib 9 r 2. Das r bedeutet „Rest“.'],
            ],
            watch: 'Das ist falsch: 7 bleiben übrig, aber es sind nur 5 Freunde. Jeder kann noch eins bekommen! Der Rest muss kleiner sein als die Zahl, durch die du teilst.',
        },
        fractions: {
            title: 'Ein Teil von einer Zahl',
            idea: 'Denk an eine Pizza. Die untere Zahl sagt: Schneide sie in so viele gleiche Teile. Die obere Zahl sagt: Nimm so viele Teile.',
            examples: [
                ['Unten steht 4: Mach 4 gleiche Teile. Jeder Teil ist 5.', 'Oben steht 3: Nimm 3 Teile. Das sind 15!'],
            ],
            watch: 'Teile durch die untere Zahl, dann rechne mal die obere. Vertausche sie nicht!',
        },
        rounding: {
            title: 'Zahlen runden',
            idea: 'Runden bedeutet: Geh zur nächsten einfachen Zahl. Das ist, als würdest du zur nächsten Bushaltestelle gehen.',
            examples: [
                ['47 steht zwischen 40 und 50.', 'Schau auf die letzte Ziffer: 7. Sie ist 5 oder mehr, also geh hoch zu 50.'],
                ['4738 steht zwischen 4700 und 4800.', 'Bei Hundertern schaust du auf die nächste Ziffer, die Zehner: 3. Sie ist kleiner als 5, also geh runter zu 4700.'],
            ],
            watch: 'Genau in der Mitte? Dann gehen wir hoch!',
        },
        roman: {
            title: 'Römische Zahlen',
            idea: 'Vor langer Zeit schrieben die Römer Zahlen mit Buchstaben. Jeder Buchstabe hat einen Wert. Lern die Buchstaben und setz sie dann zusammen.',
            examples: [
                ['Steht ein kleinerer Buchstabe nach einem größeren? Rechne plus.', 'Steht ein kleinerer Buchstabe vor einem größeren? Zieh ihn ab.', 'Um eine Zahl zu schreiben, zerlege sie zuerst: 40 und 7. Schreib jeden Teil und füg sie zusammen.'],
            ],
            watch: 'Schreib nie viermal denselben Buchstaben. 4 ist IV, nicht IIII.',
        },
    },
};
