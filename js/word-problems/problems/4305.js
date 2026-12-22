// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4305.
export default {
    sums: ['12 x 7 = 84', '84 : 2 = 42', '42 + 5 = 47', '25 - 12 = 13', '47 + 13 = 60'],
    en: {
        text: 'Ana is 12 years old. Her grandfather is 7 times as old as Ana. Her mother is half as old as her grandfather. Her father is 5 years older than her mother. How old will her father be when Ana is 25?',
        steps: ['Grandfather\'s age', 'Mother\'s age', 'Father\'s age', 'Years until Ana is 25', 'Father\'s age then'],
        unit: 'years',
    },
    zh: {
        text: '安娜12岁，爷爷的年龄是安娜的7倍，妈妈的年龄是爷爷的一半，爸爸比妈妈大5岁。安娜25岁时爸爸多少岁？',
        steps: ['爷爷的年龄', '妈妈的年龄', '爸爸的年龄', '到安娜25岁还有几年', '那时爸爸的年龄'],
        unit: '岁',
    },
    es: {
        text: 'Ana tiene 12 años. Su abuelo tiene 7 veces la edad de Ana. Su madre tiene la mitad de años que el abuelo. Su padre tiene 5 años más que su madre. ¿Cuántos años tendrá su padre cuando Ana tenga 25?',
        steps: ['Edad del abuelo', 'Edad de la madre', 'Edad del padre', 'Años hasta que Ana tenga 25', 'Edad del padre entonces'],
        unit: 'años',
    },
    hi: {
        text: 'आना 12 साल की है। उसके दादा की उम्र आना की 7 गुना है। उसकी माँ की उम्र दादा की आधी है। पापा माँ से 5 साल बड़े हैं। जब आना 25 साल की होगी तब पापा कितने साल के होंगे?',
        steps: ['दादा की उम्र', 'माँ की उम्र', 'पापा की उम्र', 'आना के 25 साल का होने में साल', 'तब पापा की उम्र'],
        unit: 'साल',
    },
    ro: {
        text: 'Ana are 12 ani. Bunicul ei are de 7 ori vârsta Anei. Mama are jumătate din vârsta bunicului. Tatăl este cu 5 ani mai mare decât mama. Câți ani va avea tatăl când Ana va avea 25 de ani?',
        steps: ['Vârsta bunicului', 'Vârsta mamei', 'Vârsta tatălui', 'Anii până când Ana are 25', 'Vârsta tatălui atunci'],
        unit: 'ani',
    },
    de: {
        text: 'Ana ist 12 Jahre alt. Ihr Opa ist 7-mal so alt wie Ana. Ihre Mutter ist halb so alt wie ihr Opa. Ihr Vater ist 5 Jahre älter als ihre Mutter. Wie alt ist ihr Vater, wenn Ana 25 ist?',
        steps: ['Alter des Opas', 'Alter der Mutter', 'Alter des Vaters', 'Jahre, bis Ana 25 ist', 'Alter des Vaters dann'],
        unit: 'Jahre',
    },
};
