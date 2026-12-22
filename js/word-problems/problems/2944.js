// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2944.
export default {
    sums: ['2 x 40 = 80', '80 - 30 = 50', '50 x 30 : 100 = 15', '50 - 15 = 35', '35 + 24 = 59'],
    en: {
        text: 'A machine shows 40 degrees. Leo sets it to twice as much. His dad sets it 30 degrees lower. Then his mum makes it 30% lower. In the end his sister sets it 24 degrees higher. How many degrees does it show now?',
        steps: ['After Leo', 'After his dad', '30% of this', 'After his mum', 'After his sister'],
        unit: 'degrees',
    },
    zh: {
        text: '一台机器显示40度。利奥把它调到两倍。爸爸调低了30度。妈妈又调低了30%。最后妹妹调高了24度。现在机器显示多少度？',
        steps: ['利奥调完以后', '爸爸调完以后', '它的30%', '妈妈调完以后', '妹妹调完以后'],
        unit: '度',
    },
    es: {
        text: 'Una máquina marca 40 grados. Leo la pone al doble. Su padre la baja 30 grados. Luego su madre la baja un 30%. Al final su hermana la sube 24 grados. ¿Cuántos grados marca ahora?',
        steps: ['Después de Leo', 'Después de su padre', 'El 30% de eso', 'Después de su madre', 'Después de su hermana'],
        unit: 'grados',
    },
    hi: {
        text: 'एक मशीन 40 डिग्री दिखाती है। लियो उसे दुगुना कर देता है। पापा उसे 30 डिग्री कम करते हैं। फिर माँ उसे 30% कम करती हैं। आखिर में बहन उसे 24 डिग्री बढ़ाती है। अब मशीन कितनी डिग्री दिखाती है?',
        steps: ['लियो के बाद', 'पापा के बाद', 'इसका 30%', 'माँ के बाद', 'बहन के बाद'],
        unit: 'डिग्री',
    },
    ro: {
        text: 'Un aparat arată 40 de grade. Leo îl pune la dublu. Tatăl lui îl coboară cu 30 de grade. Apoi mama îl coboară cu 30%. La sfârșit, sora lui îl urcă cu 24 de grade. Câte grade arată acum?',
        steps: ['După Leo', 'După tatăl lui', '30% din atât', 'După mama lui', 'După sora lui'],
        unit: 'grade',
    },
    de: {
        text: 'Eine Maschine zeigt 40 Grad. Leo stellt sie auf doppelt so viel. Sein Vater stellt sie 30 Grad niedriger. Dann stellt seine Mutter sie 30% niedriger. Am Ende stellt seine Schwester sie 24 Grad höher. Wie viel Grad zeigt sie jetzt?',
        steps: ['Nach Leo', 'Nach dem Vater', '30% davon', 'Nach der Mutter', 'Nach der Schwester'],
        unit: 'Grad',
    },
};
