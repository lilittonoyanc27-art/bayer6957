/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question } from './types';

export const initialQuestions: Question[] = [
  // ==========================================
  // MODE: TIMES BATTLE (Ժամանակների մարտ) - 20 Questions
  // ==========================================
  {
    id: 'tb_1',
    mode: 'times_battle',
    question: 'Ayer nosotros ______ (ir) a un restaurante español.',
    translation: 'Երեկ մենք գնացինք իսպանական ռեստորան։',
    options: ['fuimos', 'hemos ido', 'vamos', 'íbamos'],
    correctAnswer: 'fuimos',
    explanation: '«Ayer» (երեկ) բառը ցույց է տալիս անցյալում ավարտված գործողություն, ուստի օգտագործվում է Pretérito Indefinido (fuimos):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_2',
    mode: 'times_battle',
    question: 'Esta mañana yo ______ (desayunar) un trozo de tortilla.',
    translation: 'Այսօր առավոտյան ես նախաճաշել եմ տորտիլյայի մի կտոր։',
    options: ['desayuné', 'he desayunado', 'desayuno', 'desayunaba'],
    correctAnswer: 'he desayunado',
    explanation: '«Esta mañana» (այսօր առավոտյան) ժամանակային միավորը ներկայի հետ կապ ունի, ուստի օգտագործվում է Pretérito Perfecto (he desayunado):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_3',
    mode: 'times_battle',
    question: 'Cuando yo ______ (ser) pequeño, jugaba mucho con videojuegos.',
    translation: 'Երբ ես փոքր էի, շատ էի խաղում տեսախաղեր։',
    options: ['fui', 'he sido', 'soy', 'era'],
    explanation: 'Մանկության նկարագրության և սովորական գործողությունների համար անցյալում օգտագործվում է Pretérito Imperfecto (era):',
    correctAnswer: 'era',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_4',
    mode: 'times_battle',
    question: 'Mañana mis amigos ______ (visitar) el museo del Prado.',
    translation: 'Վաղը իմ ընկերները կայցելեն Պրադո թանգարան։',
    options: ['visitarán', 'visitaron', 'visitarían', 'han visitado'],
    correctAnswer: 'visitarán',
    explanation: '«Mañana» (վաղը) ցույց է տալիս ապառնի ժամանակ, ուստի օգտագործվում է Futuro Simple (visitarán):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_5',
    mode: 'times_battle',
    question: 'Antes de salir, nosotros ya ______ (hacer) las maletas.',
    translation: 'Մինչ դուրս գալը մենք արդեն հավաքել էինք (պատրաստել էինք) ճամպրուկները։',
    options: ['hemos hecho', 'hicimos', 'habíamos hecho', 'hacíamos'],
    correctAnswer: 'habíamos hecho',
    explanation: '«Ya» (արդեն) և նախորդող գործողությունն անցյալում արտահայտվում է Pretérito Pluscuamperfecto-ով (habíamos hecho):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tb_6',
    mode: 'times_battle',
    question: '¿Qué ______ (hacer) tú ayer a las cinco de la tarde?',
    translation: 'Ի՞նչ էիր անում դու երեկ կեսօրից հետո ժամը հնգին։',
    options: ['haces', 'hiciste', 'has hecho', 'hacías'],
    correctAnswer: 'hiciste',
    explanation: 'Կոնկրետ անցյալ պահի ավարտված գործողության համար օգտագործվում է Pretérito Indefinido (hiciste):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tb_7',
    mode: 'times_battle',
    question: 'Mientras mi madre ______ (cocinar), yo estudiaba español.',
    translation: 'Մինչ մայրս պատրաստում էր ուտելիք, ես իսպաներեն էի սովորում։',
    options: ['cocinó', 'cocinaba', 'ha cocinado', 'cocina'],
    correctAnswer: 'cocinaba',
    explanation: '«Mientras» (մինչդեռ/մինչ) բառը ցույց է տալիս երկու զուգահեռ ընթացող գործողություն անցյալում՝ Pretérito Imperfecto (cocinaba):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tb_8',
    mode: 'times_battle',
    question: 'Yo nunca ______ (estar) en Barcelona. ¡Tengo que ir!',
    translation: 'Ես երբեք չեմ եղել Բարսելոնայում։ Պետք է գնամ։',
    options: ['estuve', 'he estado', 'estoy', 'estaba'],
    correctAnswer: 'he estado',
    explanation: '«Nunca»-ով կյանքի փորձը նկարագրելիս օգտագործում ենք Pretérito Perfecto (he estado), քանի որ ժամանակը սահմանափակված չէ։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_9',
    mode: 'times_battle',
    question: 'El año pasado, mis padres me ______ (regalar) una bicicleta.',
    translation: 'Անցյալ տարի ծնողներս ինձ հեծանիվ նվիրեցին։',
    options: ['regalaron', 'han regalado', 'regalan', 'regalaban'],
    correctAnswer: 'regalaron',
    explanation: '«El año pasado» (անցյալ տարի) ժամանակային միավորի հետ օգտագործվում է Pretérito Indefinido (regalaron):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_10',
    mode: 'times_battle',
    question: 'En el futuro, la gente ______ (viajar) en coches voladores.',
    translation: 'Ապագայում մարդիկ կճանապարհորդեն թռչող մեքենաներով։',
    options: ['viajaron', 'viajará', 'viajarán', 'viajan'],
    correctAnswer: 'viajarán',
    explanation: 'Ապագայի կանխատեսումների համար օգտագործվում է Futuro Simple (viajarán - «մարդիկ» հոգնակիի համար):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_11',
    mode: 'times_battle',
    question: 'Siempre que ______ (hacer) buen tiempo, íbamos al parque.',
    translation: 'Ամեն անգամ, երբ լավ եղանակ էր լինում, մենք գնում էինք այգի։',
    options: ['hizo', 'hacía', 'ha hecho', 'hará'],
    correctAnswer: 'hacía',
    explanation: 'Անցյալում կրկնվող գործողություն կամ սովորույթ նկարագրելիս օգտագործվում է Pretérito Imperfecto (hacía):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tb_12',
    mode: 'times_battle',
    question: '¿Y tú? ¿Cuándo ______ (aprender) a montar en bici?',
    translation: 'Իսկ դո՞ւ։ Ե՞րբ սովորեցիր հեծանիվ վարել։',
    options: ['aprendiste', 'has aprendido', 'aprendías', 'aprendes'],
    correctAnswer: 'aprendiste',
    explanation: 'Անցյալում կոնկրետ պահին կատարված և ավարտված գործողություն՝ Pretérito Indefinido (aprendiste):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_13',
    mode: 'times_battle',
    question: 'Hoy nosotros ______ (jugar) un partido de fútbol genial.',
    translation: 'Այսօր մենք հիանալի ֆուտբոլային խաղ խաղացինք։',
    options: ['jugamos', 'hemos jugado', 'jugábamos', 'jugaremos'],
    correctAnswer: 'hemos jugado',
    explanation: '«Hoy» (այսօր) ցույց է տալիս դեռ չավարտված ժամանակահատված, ուստի օգտագործում ենք Pretérito Perfecto (hemos jugado):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_14',
    mode: 'times_battle',
    question: 'Cuando sonó el teléfono, yo ______ (ver) una película.',
    translation: 'Երբ հեռախոսը զանգեց, ես ֆիլմ էի դիտում (ընթացիկ գործողություն)։',
    options: ['vi', 'he visto', 'veía', 'veré'],
    correctAnswer: 'veía',
    explanation: 'Անցյալում ընթացքի մեջ գտնվող գործողություն, որն ընդհատվել է մեկ այլ կարճ գործողությամբ (sonó)՝ Pretérito Imperfecto (veía):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tb_15',
    mode: 'times_battle',
    question: 'Creo que dentro de unos años yo ______ (hablar) español muy bien.',
    translation: 'Կարծում եմ՝ մի քանի տարուց ես շատ լավ կխոսեմ իսպաներեն։',
    options: ['hable', 'hablaré', 'hablé', 'hablaba'],
    correctAnswer: 'hablaré',
    explanation: '«Dentro de unos años» (մի քանի տարուց) վերաբերում է ապագային՝ Futuro Simple (hablaré) «yo»-ի համար։',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tb_16',
    mode: 'times_battle',
    question: 'A las ocho de la tarde, Pedro ya ______ (comer) todo el postre.',
    translation: 'Երեկոյան ժամը ութին Պեդրոն արդեն կերել էր ամբողջ աղանդերը։',
    options: ['comió', 'ha comido', 'coma', 'había comido'],
    correctAnswer: 'había comido',
    explanation: 'Անցյալի մեկ այլ գործողությունից կամ կոնկրետ ժամից առաջ տեղի ունեցած գործողություն՝ Pretérito Pluscuamperfecto (había comido):',
    points: 10,
    difficulty: 'hard'
  },
  {
    id: 'tb_17',
    mode: 'times_battle',
    question: 'El domingo pasado ellos ______ (ir) a la playa en tren.',
    translation: 'Անցյալ կիրակի նրանք գնացքով գնացին լողափ։',
    options: ['fueron', 'van', 'iban', 'han ido'],
    correctAnswer: 'fueron',
    explanation: '«El domingo pasado» (անցյալ կիրակի) պահանջում է կառույցի Pretérito Indefinido ձևը (fueron):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_18',
    mode: 'times_battle',
    question: 'Nosotros ______ (vivir) en Sevilla cuando empezó la serie.',
    translation: 'Մենք ապրում էինք Սևիլյայում, երբ սկսվեց հեռուստասերիալը։',
    options: ['vivimos', 'hemos vivido', 'vivíamos', 'viviremos'],
    correctAnswer: 'vivíamos',
    explanation: 'Անցյալի ֆոնային իրադրություն կամ երկարատև վիճակ նկարագրելիս օգտագործվում է Pretérito Imperfecto (vivíamos):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tb_19',
    mode: 'times_battle',
    question: '¿Qué ______ (regalar, tú) a tu hermano por su cumpleaños mañana?',
    translation: 'Ի՞նչ ես նվիրելու եղբորդ վաղը՝ նրա ծննդյան օրը։',
    options: ['regalaste', 'regalarás', 'regalabas', 'has regalado'],
    correctAnswer: 'regalarás',
    explanation: '«Mañana» հուշող բառն է ապագա ժամանակի համար՝ Futuro Simple (regalarás):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tb_20',
    mode: 'times_battle',
    question: 'Esta semana nosotros ______ (estudiar) mucha gramática en la escuela.',
    translation: 'Այս շաբաթ մենք դպրոցում շատ քերականություն ենք սովորել։',
    options: ['estudiamos', 'estudiábamos', 'hemos estudiado', 'estudiaremos'],
    correctAnswer: 'hemos estudiado',
    explanation: '«Esta semana»-ն (այս շաբաթ) ներառում է ներկա պահը, ուստի պահանջում է Pretérito Perfecto (hemos estudiado):',
    points: 10,
    difficulty: 'easy'
  },

  // ==========================================
  // MODE: IMPERATIVO CHALLENGE (Հրամայական հրամաններ) - 20 Questions
  // ==========================================
  {
    id: 'imp_1',
    mode: 'imperativo_challenge',
    question: '¡______ (tú, hablar) más alto, por favor! No te escucho.',
    translation: 'Խոսի՛ր ավելի բարձր, խնդրում եմ։ Չեմ լսում քեզ։',
    options: ['Habla', 'Hables', 'Hable', 'Hablad'],
    correctAnswer: 'Habla',
    explanation: '«Tú»-ի դրական հրամայականի համար Ar խմբի բայերն ստանում են «-a» վերջավորությունը (habla):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_2',
    mode: 'imperativo_challenge',
    question: 'No ______ (tú, comer) tanto chocolate, que te va a doler la barriga.',
    translation: 'Մի՛ կեր այդքան շատ շոկոլադ, փորդ կցավի։',
    options: ['comas', 'come', 'coma', 'comáis'],
    correctAnswer: 'comas',
    explanation: '«Tú»-ի ժխտական հրամայականը կաղմվում է Subjuntivo-ով՝ «no comas»:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'imp_3',
    mode: 'imperativo_challenge',
    question: 'Señor Gómez, ______ (usted, firmar) este documento aquí.',
    translation: 'Պարո՛ն Գոմես, ստորագրե՛ք այս փաստաթուղթն այստեղ։',
    options: ['firma', 'firmes', 'firme', 'firmen'],
    correctAnswer: 'firme',
    explanation: '«Usted»-ի հարգալից հրամայականի համար Ar խմբի բայերն ստանում են «-e» վերջավորությունը (firme):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'imp_4',
    mode: 'imperativo_challenge',
    question: 'Chicos, ______ (vosotros, hacer) los deberes de español.',
    translation: 'Երեխանե՛ր, արե՛ք իսպաներենի տնային աշխատանքները։',
    options: ['haces', 'hace', 'haz', 'haced'],
    correctAnswer: 'haced',
    explanation: '«Vosotros»-ի դրական հրամայականում անորոշ դերբայի «-r»-ը փոխարինվում է «-d»-ով (haced):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_5',
    mode: 'imperativo_challenge',
    question: '¡______ (tú, venir) aquí ahora mismo, Juan!',
    translation: 'Արի՛ այստեղ հենց հիմա, Խուա՛ն։',
    options: ['Viene', 'Vengas', 'Ven', 'Venga'],
    correctAnswer: 'Ven',
    explanation: '«Venir» բայը «tú»-ի համար ունի անկանոն հրամայական ձև՝ «ven»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_6',
    mode: 'imperativo_challenge',
    question: 'No ______ (tú, hacer) ruido. El bebé está durmiendo.',
    translation: 'Աղմուկ մի՛ արա։ Երեխան քնած է։',
    options: ['haz', 'hagas', 'hace', 'haga'],
    correctAnswer: 'hagas',
    explanation: '«Hacer» բայի ժխտական հրամայականը «tú»-ի համար կազմվում է Subjuntivo-ով՝ «no hagas»:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'imp_7',
    mode: 'imperativo_challenge',
    question: '¡______ (tú, tener) cuidado con el perro!',
    translation: 'Զգո՛ւյշ եղիր շնից։',
    options: ['Ten', 'Tengas', 'Tiene', 'Tened'],
    correctAnswer: 'Ten',
    explanation: '«Tener» բայի հրամայական ձևը «tú» դերանվան համար անկանոն է՝ «ten»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_8',
    mode: 'imperativo_challenge',
    question: 'Señores, ______ (ustedes, pasar) a la sala de reuniones.',
    translation: 'Պարոնա՛յք, անցե՛ք ժողովների դահլիճ։',
    options: ['pasa', 'pasen', 'pases', 'pasad'],
    correctAnswer: 'pasen',
    explanation: '«Ustedes»-ի հարգալից հոգնակի հրամայականը Ar խմբի համար ստանում է «-en» վերջավորությունը (pasen):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_9',
    mode: 'imperativo_challenge',
    question: '¡______ (tú, salir) de la habitación inmediatamente!',
    translation: 'Դո՛ւրս արի սենյակից անմիջապես։',
    options: ['Sales', 'Salga', 'Sal', 'Salid'],
    correctAnswer: 'Sal',
    explanation: '«Salir» բայի դրական հրամայականը «tú» դերանվան համար անկանոն է՝ «sal»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_10',
    mode: 'imperativo_challenge',
    question: 'No ______ (tú, ir) a ese parque de noche, es peligroso.',
    translation: 'Գիշերը մի՛ գնա այդ այգի, վտանգավոր է։',
    options: ['ve', 'vayas', 'vaya', 'vayáis'],
    correctAnswer: 'vayas',
    explanation: '«Ir» բայի ժխտական հրամայական ձևը «tú» դերանվան համար կազմվում է Subjuntivo-ով՝ «no vayas»:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'imp_11',
    mode: 'imperativo_challenge',
    question: '¡______ (tú, decir) la verdad siempre!',
    translation: 'Մի՛շտ ասա ճշմարտությունը։',
    options: ['Dices', 'Di', 'Diga', 'Digas'],
    correctAnswer: 'Di',
    explanation: '«Decir» բայի դրական հրամայական ձևը «tú»-ի համար անկանոն է՝ «di»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_12',
    mode: 'imperativo_challenge',
    question: 'Por favor, ______ (vosotros, escuchar) con atención a la profesora.',
    translation: 'Խնդրում եմ, ուշադի՛ր լսեք ուսուցչուհուն։',
    options: ['escuchad', 'escucha', 'escuches', 'escuchen'],
    correctAnswer: 'escuchad',
    explanation: '«Vosotros»-ի դրական հրամայականի վերջավորությունն է «-d» (escuchad):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_13',
    mode: 'imperativo_challenge',
    question: '¡______ (tú, poner) el libro sobre la mesa!',
    translation: 'Գիրքը դի՛ր սեղանին։',
    options: ['Pones', 'Pone', 'Pon', 'Ponga'],
    correctAnswer: 'Pon',
    explanation: '«Poner» բայի դրական հրամայական ձևը «tú»-ի համար անկանոն է՝ «pon»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_14',
    mode: 'imperativo_challenge',
    question: 'No ______ (vosotros, correr) por los pasillos de la escuela.',
    translation: 'Մի՛ վազեք դպրոցի միջանցքներով։',
    options: ['corréis', 'corred', 'corran', 'corráis'],
    correctAnswer: 'corráis',
    explanation: '«Vosotros» դերանվան ժխտական հրամայականը կազմվում է Subjuntivo-ով՝ «no corráis»:',
    points: 10,
    difficulty: 'hard'
  },
  {
    id: 'imp_15',
    mode: 'imperativo_challenge',
    question: '¡______ (tú, ser) valiente! Todo saldrá bien.',
    translation: 'Համարձա՛կ եղիր։ Ամեն ինչ լավ կլինի։',
    options: ['Sé', 'Seas', 'Sea', 'Sed'],
    correctAnswer: 'Sé',
    explanation: '«Ser» բայի դրական հրամայական ձևը «tú» դերանվան համար անկանոն է՝ «sé»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_16',
    mode: 'imperativo_challenge',
    question: 'Por favor, señora, ______ (escribir) su nombre aquí.',
    translation: 'Խնդրում եմ, տիկի՛ն, գրե՛ք ձեր անունն այստեղ։',
    options: ['escribe', 'escriba', 'escribas', 'escriban'],
    correctAnswer: 'escriba',
    explanation: 'Señora-ն հուշում է «usted» հարգալից ձևը։ Ir խմբի բայերը ստանում են «-a» (escriba):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'imp_17',
    mode: 'imperativo_challenge',
    question: 'No ______ (tú, perder) el tiempo mirando el móvil.',
    translation: 'Ժամանակ մի՛ կորցրու հեռախոսին նայելով։',
    options: ['pierdas', 'pierde', 'pierda', 'perderás'],
    correctAnswer: 'pierdas',
    explanation: '«Perder» (e -> ie) բայի ժխտական հրամայականը «tú»-ի համար Subjuntivo ձևն է՝ «no pierdas»:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'imp_18',
    mode: 'imperativo_challenge',
    question: '¡______ (tú, abrir) la ventana, por favor! Hace mucho calor.',
    translation: 'Բա՛ց արա պատուհանը, խնդրում եմ։ Շատ շոգ է։',
    options: ['Abre', 'Abres', 'Abra', 'Abrid'],
    correctAnswer: 'Abre',
    explanation: 'Ir խմբի բայերի դրական հրամայականը «tú» դերանվան համար ստանում է «-e» վերջավորություն (abre):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'imp_19',
    mode: 'imperativo_challenge',
    question: 'No ______ (tú, cerrar) la puerta del todo.',
    translation: 'Դուռը լրիվ մի՛ փակիր։',
    options: ['cierres', 'cierra', 'cierras', 'cerres'],
    correctAnswer: 'cierres',
    explanation: '«Cerrar» բայի ժխտական հրամայականը «tú»-ի համար կազմվում է Subjuntivo-ով (cierres):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'imp_20',
    mode: 'imperativo_challenge',
    question: '¡______ (tú, cantar) conmigo esta bonita canción!',
    translation: 'Երգի՛ր ինձ հետ այս գեղեցիկ երգը։',
    options: ['Cantas', 'Canta', 'Cante', 'Canted'],
    correctAnswer: 'Canta',
    explanation: 'Ar խմբի բայերի դրական հրամայականը «tú»-ի համար վերջանում է «-a»-ով (canta):',
    points: 10,
    difficulty: 'easy'
  },

  // ==========================================
  // MODE: TRAVEL ESPANA (Ճանապարհորդություն Իսպանիայում) - 20 Questions
  // ==========================================
  {
    id: 'tr_1',
    mode: 'travel_espana',
    question: 'En el aeropuerto: ¿Dónde tengo que ______ mi equipaje?',
    translation: 'Օդանավակայանում. Որտե՞ղ պետք է գրանցեմ (հանձնեմ) իմ ուղեբեռը։',
    options: ['facturar', 'comprar', 'comer', 'vender'],
    correctAnswer: 'facturar',
    explanation: 'Ուղեբեռը հանձնելու համար օգտագործվում է «facturar el equipaje» կապակցությունը։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_2',
    mode: 'travel_espana',
    question: 'En el restaurante: Camarero, ¿nos trae la ______ , por favor?',
    translation: 'Ռեստորանում. Մատուցո՛ղ, կբերե՞ք հաշիվը, խնդրում եմ։',
    options: ['carta', 'cuenta', 'comida', 'propina'],
    correctAnswer: 'cuenta',
    explanation: '«La cuenta» նշանակում է ուտելուց հետո վճարվող հաշիվը։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_3',
    mode: 'travel_espana',
    question: 'En el hotel: Hola, tengo una ______ a nombre de Carlos Puyol.',
    translation: 'Հյուրանոցում. Բարև ձեզ, ես ունեմ ամրագրում Կառլոս Պույոլի անունով։',
    options: ['habitación', 'reserva', 'maleta', 'llave'],
    correctAnswer: 'reserva',
    explanation: '«Tener una reserva» նշանակում է ամրագրում ունենալ։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_4',
    mode: 'travel_espana',
    question: 'En la tienda: ¿Cuánto ______ esta camiseta azul?',
    translation: 'Խանութում. Ի՞նչ արժե այս կապույտ մարզաշապիկը։',
    options: ['cuesta', 'cuestan', 'pagas', 'compras'],
    correctAnswer: 'cuesta',
    explanation: 'Մեկ իրի գինը հարցնելիս օգտագործում ենք «¿Cuánto cuesta?» (camiseta-ն եզակի է):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_5',
    mode: 'travel_espana',
    question: 'En la farmacia: Me duele mucho la cabeza. ¿Tiene alguna ______?',
    translation: 'Դեղատանը. Գլուխս շատ է ցավում։ Ունե՞ք որևէ դեղահաբ։',
    options: ['pastilla', 'comida', 'tirita', 'receta'],
    correctAnswer: 'pastilla',
    explanation: '«La pastilla» նշանակում է հաբ կամ դեղահաբ, որն օգնում է ցավի դեպքում։',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tr_6',
    mode: 'travel_espana',
    question: 'En el transporte: ¿Dónde puedo comprar un ______ de ida y vuelta?',
    translation: 'Տրանսպորտում. Որտե՞ղ կարող եմ գնել երկկողմանի տոմս (գնալ-գալու)։',
    options: ['tren', 'andén', 'billete', 'viaje'],
    correctAnswer: 'billete',
    explanation: '«Billete de ida y vuelta» նշանակում է երկկողմանի տոմս (գնալ-գալու տոմս)։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_7',
    mode: 'travel_espana',
    question: 'En la calle: Perdone, ¿dónde está la ______ de metro más cercana?',
    translation: 'Փողոցում. Ներեցեք, որտե՞ղ է մետրոյի ամենամոտ կայարանը։',
    options: ['parada', 'estación', 'vía', 'puerta'],
    correctAnswer: 'estación',
    explanation: 'Մետրոյի համար ասում ենք «estación de metro» (մետրոյի կայարան):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_8',
    mode: 'travel_espana',
    question: 'En el hotel: ¿A qué hora es el ______ mañana por la mañana?',
    translation: 'Հյուրանոցում. Ժամը քանիսի՞ն է նախաճաշը վաղը առավոտյան։',
    options: ['desayuno', 'almuerzo', 'cena', 'recepción'],
    correctAnswer: 'desayuno',
    explanation: 'Հյուրանոցում առավոտյան մատուցվող սնունդը նախաճաշն է՝ «el desayuno»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_9',
    mode: 'travel_espana',
    question: 'En el restaurante: ¿Qué platos de ______ tienen hoy?',
    translation: 'Ռեստորանում. Օրվա ի՞նչ ուտեստներ (մենյու) ունեք այսօր։',
    options: ['comida', 'menú', 'postre', 'bebida'],
    correctAnswer: 'menú',
    explanation: 'Իսպանիայում «el menú del día» նշանակում է օրվա համալիր ճաշացուցակը։',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tr_10',
    mode: 'travel_espana',
    question: 'En la tienda: ¿Puedo pagar con ______ de crédito?',
    translation: 'Խանութում. Կարո՞ղ եմ վճարել վարկային քարտով։',
    options: ['dinero', 'tarjeta', 'efectivo', 'moneda'],
    correctAnswer: 'tarjeta',
    explanation: '«Tarjeta de crédito» նշանակում է վարկային քարտ։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_11',
    mode: 'travel_espana',
    question: 'En el aeropuerto: El avión sale de la ______ número 4.',
    translation: 'Օդանավակայանում. Ինքնաթիռը մեկնում է համար 4 դարպասից (ելքից)։',
    options: ['pista', 'puerta de embarque', 'estación', 'recepción'],
    correctAnswer: 'puerta de embarque',
    explanation: 'Օդանավակայանում ինքնաթիռ նստելու ելքը կոչվում է «puerta de embarque»:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tr_12',
    mode: 'travel_espana',
    question: 'En el taxi: Lléveme a la estación de Atocha, por favor. ¿Cuánto ______?',
    translation: 'Տաքսիում. Տարե՛ք ինձ Ատոչա կայարան, խնդրում եմ։ Ի՞նչքան կլինի (վճարը)։',
    options: ['es', 'vale', 'cuenta', 'dinero'],
    correctAnswer: 'es',
    explanation: 'Ընդհանուր արժեքը հարցնելիս օգտագործվում է «¿Cuánto es?» (Ի՞նչքան պետք է վճարեմ):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_13',
    mode: 'travel_espana',
    question: 'En el hotel: ¿Tienen una habitación con vistas al ______?',
    translation: 'Հյուրանոցում. Դեպի ծովը տեսարանով սենյակ ունե՞ք։',
    options: ['sol', 'mar', 'baño', 'ascensor'],
    correctAnswer: 'mar',
    explanation: '«Vistas al mar» նշանակում է տեսարան դեպի ծով։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_14',
    mode: 'travel_espana',
    question: 'En la calle: Disculpe, ¿cómo puedo ______ al Prado?',
    translation: 'Փողոցում. Ներեցեք, ինչպե՞ս կարող եմ հասնել Պրադո։',
    options: ['caminar', 'llegar', 'estar', 'ver'],
    correctAnswer: 'llegar',
    explanation: 'Որևէ վայր հասնելու ձևը հարցնելու համար օգտագործվում է «llegar a» բայը։',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tr_15',
    mode: 'travel_espana',
    question: 'En la farmacia: Me he cortado. ¿Tiene unas ______?',
    translation: 'Դեղատանը. Կտրել եմ ձեռքս։ Ունե՞ք կպչուն սպեղանիներ (պլաստիր)։',
    options: ['tiritas', 'pastillas', 'jarabes', 'cremas'],
    correctAnswer: 'tiritas',
    explanation: '«Tirita» նշանակում է բժշկական կպչուն սպեղանի (լեյկոպլաստիր)։',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tr_16',
    mode: 'travel_espana',
    question: 'En la tienda: Me gustaría probarme estos pantalones. ¿Dónde están los ______?',
    translation: 'Խանութում. Կցանկանայի փորձել այս տաբատը։ Որտե՞ղ են հանդերձարանները։',
    options: ['probadores', 'armarios', 'baños', 'espejos'],
    correctAnswer: 'probadores',
    explanation: 'Հագուստի խանութում հանդերձարանը (փորձասենյակը) կոչվում է «el probador» (հոգնակի՝ probadores):',
    points: 10,
    difficulty: 'hard'
  },
  {
    id: 'tr_17',
    mode: 'travel_espana',
    question: 'En el restaurante: ¿Nos puede tomar ______ de los platos?',
    translation: 'Ռեստորանում. Կարո՞ղ եք ընդունել մեր պատվերը։',
    options: ['nota', 'comida', 'agua', 'cuenta'],
    correctAnswer: 'nota',
    explanation: '«Tomar nota» նշանակում է գրանցել կամ ընդունել ուտեստների պատվերը։',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tr_18',
    mode: 'travel_espana',
    question: 'En el tren: Disculpe, ¿este tren va ______ a Barcelona sin paradas?',
    translation: 'Գնացքում. Ներեցեք, այս գնացքն ուղի՞ղ է գնում Բարսելոնա՝ առանց կանգառների։',
    options: ['directo', 'rápido', 'lejos', 'cerca'],
    correctAnswer: 'directo',
    explanation: 'Առանց կանգառների ուղիղ գնացող տրանսպորտը կոչվում է «directo»:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tr_19',
    mode: 'travel_espana',
    question: 'En la farmacia: ¿Necesito una ______ médica para comprar este medicamento?',
    translation: 'Դեղատանը. Ինձ բժշկի դեղատո՞մս է պետք այս դեղը գնելու համար։',
    options: ['receta', 'carta', 'nota', 'factura'],
    correctAnswer: 'receta',
    explanation: '«Receta médica» նշանակում է բժշկի դեղատոմս։',
    points: 10,
    difficulty: 'hard'
  },
  {
    id: 'tr_20',
    mode: 'travel_espana',
    question: 'En el restaurante: De primero quiero gazpacho, y de ______ pollo asado.',
    translation: 'Ռեստորանում. Որպես առաջին ուտեստ ցանկանում եմ գասպաչո (սառը ապուր), իսկ որպես երկրորդ՝ տապակած հավ։',
    options: ['segundo', 'postre', 'bebida', 'primero'],
    correctAnswer: 'segundo',
    explanation: '«De segundo (plato)» նշանակում է «որպես երկրորդ ուտեստ»:',
    points: 10,
    difficulty: 'easy'
  },

  // ==========================================
  // MODE: ERROR DETECTIVE (Սխալների դետեկտիվ) - 20 Questions
  // ==========================================
  {
    id: 'err_1',
    mode: 'error_detective',
    question: 'Encuentra el error: "A mí me gusta los libros de aventuras."',
    translation: 'Գտի՛ր սխալը. «A mí me gusta los libros de aventuras.»',
    options: ['gusta → gustan', 'mí → mi', 'los → el', 'de → para'],
    correctAnswer: 'gusta → gustan',
    explanation: '«Los libros»-ը հոգնակի է, ուստի «gustar» բայը պետք է լինի հոգնակի ձևով՝ «gustan»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'err_2',
    mode: 'error_detective',
    question: 'Encuentra el error: "Yo ha comido una paella riquísima."',
    translation: 'Գտի՛ր սխալը. «Yo ha comido una paella riquísima.»',
    options: ['ha → he', 'comido → comer', 'una → un', 'riquísima → rico'],
    correctAnswer: 'ha → he',
    explanation: '«Yo» դերանվան համար Pretérito Perfecto-ում օժանդակ բայը պետք է լինի «he» և ոչ թե «ha»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'err_3',
    mode: 'error_detective',
    question: 'Encuentra el error: "María es más alta que mi."',
    translation: 'Գտի՛ր սխալը. «María es más alta que mi.»',
    options: ['mi → yo', 'alta → alto', 'que → de', 'es → está'],
    correctAnswer: 'mi → yo',
    explanation: 'Համեմատություններում «que»-ից հետո օգտագործվում է անձնական դերանվան ուղիղ ձևը՝ «yo» և ոչ թե «mi»:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'err_4',
    mode: 'error_detective',
    question: 'Encuentra el error: "Ayer yo iré al cine con mi hermano."',
    translation: 'Գտի՛ր սխալը. «Ayer yo iré al cine con mi hermano.»',
    options: ['iré → fui', 'al → a el', 'con → para', 'hermano → hermana'],
    correctAnswer: 'iré → fui',
    explanation: '«Ayer» (երեկ) բառը ցույց է տալիս անցյալ ժամանակ, ուստի ապառնիի փոխարեն պետք է լինի «fui» (անցյալ):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'err_5',
    mode: 'error_detective',
    question: 'Encuentra el error: "Tengo un coche muy rápida."',
    translation: 'Գտի՛ր սխալը. «Tengo un coche muy rápida.»',
    options: ['rápida → rápido', 'un → una', 'coche → casa', 'muy → mucho'],
    correctAnswer: 'rápida → rápido',
    explanation: '«Coche» գոյականը արական սեռի է, ուստի ածականը նույնպես պետք է համաձայնեցվի արական սեռով՝ «rápido»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'err_6',
    mode: 'error_detective',
    question: 'Encuentra el error: "La gente en España son muy amables."',
    translation: 'Գտի՛ր սխալը. «La gente en España son muy amables.»',
    options: ['son → es', 'amables → amable', 'en → de', 'gente → gentes'],
    correctAnswer: 'son → es',
    explanation: 'Իսպաներենում «la gente» (մարդիկ) բառը եզակի թվով է և պահանջում է եզակի բայաձև՝ «es»:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'err_7',
    mode: 'error_detective',
    question: 'Encuentra el error: "Mañana voy a escribir una carta a él."',
    translation: 'Գտի՛ր սխալը. «Mañana voy a escribir una carta a él.»',
    options: ['a él → le', 'escribir → escribo', 'una → un', 'voy a → iré'],
    correctAnswer: 'a él → le',
    explanation: 'Իսպաներեն նախադասության մեջ պարտադիր է անուղղակի դերանվան կիրառությունը՝ «le voy a escribir» կամ «voy a escribirle»:',
    points: 10,
    difficulty: 'hard'
  },
  {
    id: 'err_8',
    mode: 'error_detective',
    question: 'Encuentra el error: "Me duele los ojos por la pantalla."',
    translation: 'Գտի՛ր սխալը. «Me duele los ojos por la pantalla.»',
    options: ['duele → duelen', 'los → el', 'por → para', 'ojos → ojo'],
    correctAnswer: 'duele → duelen',
    explanation: 'Ցավող օրգանը հոգնակի թվում է («los ojos»), ուստի «doler» բայը պետք է լինի հոգնակիով՝ «duelen»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'err_9',
    mode: 'error_detective',
    question: 'Encuentra el error: "Esta es la casa de el profesor."',
    translation: 'Գտի՛ր սխալը. «Esta es la casa de el profesor.»',
    options: ['de el → del', 'esta → este', 'es → está', 'profesor → profesora'],
    correctAnswer: 'de el → del',
    explanation: '«de» նախդիրը և «el» որոշիչ հոդը միաձուլվում են՝ կազմելով «del» հոդակապակցությունը:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'err_10',
    mode: 'error_detective',
    question: 'Encuentra el error: "Yo estoy estudiando español desde dos años."',
    translation: 'Գտի՛ր սխալը. «Yo estoy estudiando español desde dos años.»',
    options: ['desde → desde hace', 'estudiando → estudiar', 'estoy → soy', 'dos → mucho'],
    correctAnswer: 'desde → desde hace',
    explanation: 'Ժամանակի տևողությունը ցույց տալու համար օգտագործվում է «desde hace» կառույցը, իսկ «desde»-ն օգտագործվում է կոնկրետ տարեթվի կամ կետի համար։',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'err_11',
    mode: 'error_detective',
    question: 'Encuentra el error: "La agua de esta botella está muy fría."',
    translation: 'Գտի՛ր սխալը. «La agua de esta botella está muy fría.»',
    options: ['La → El', 'agua → aguas', 'botella → vaso', 'fría → frío'],
    correctAnswer: 'La → El',
    explanation: 'Թեև «agua»-ն իգական սեռի է, շեշտված «a-»-ով սկսվելու պատճառով բարեհնչյունության համար օգտագործվում է «el» հոդը (el agua):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'err_12',
    mode: 'error_detective',
    question: 'Encuentra el error: "He comprado un libro para mi hermano ayer."',
    translation: 'Գտի՛ր սխալը. «He comprado un libro para mi hermano ayer.»',
    options: ['He comprado → Compré', 'para → por', 'libro → mesa', 'ayer → hoy'],
    correctAnswer: 'He comprado → Compré',
    explanation: '«Ayer» (երեկ) բառի առկայությամբ նախադասության մեջ պետք է լինի Pretérito Indefinido (compré) և ոչ թե Perfecto (he comprado):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'err_13',
    mode: 'error_detective',
    question: 'Encuentra el error: "Madrid es la más grande ciudad de España."',
    translation: 'Գտի՛ր սխալը. «Madrid es la más grande ciudad de España.»',
    options: ['la más grande ciudad → la ciudad más grande', 'es → está', 'gande → grande', 'de → en'],
    correctAnswer: 'la más grande ciudad → la ciudad más grande',
    explanation: 'Իսպաներենում գերադրական աստիճանի կառույցում գոյականը դրվում է «más»-ից առաջ՝ «la ciudad más grande»:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'err_14',
    mode: 'error_detective',
    question: 'Encuentra el error: "No me gusta nadar en el mar porque es peligroso."',
    translation: 'Գտի՛ր սխալը. «No me gusta nadar en el mar porque es peligroso.» (Ուշադրություն, այստեղ գուցե սխալ չկա՞):',
    options: ['No hay error', 'no me → no mí', 'porque → por qué', 'en el → del'],
    correctAnswer: 'No hay error',
    explanation: 'Այս նախադասությունը լիովին ճիշտ է կազմված և որևէ սխալ չունի։',
    points: 10,
    difficulty: 'hard'
  },
  {
    id: 'err_15',
    mode: 'error_detective',
    question: 'Encuentra el error: "Mis abuelos son de italia y hablan italiano."',
    translation: 'Գտի՛ր սխալը. «Mis abuelos son de italia y hablan italiano.»',
    options: ['italia → Italia', 'hablan → hablas', 'de → desde', 'abuelos → abuelas'],
    correctAnswer: 'italia → Italia',
    explanation: 'Երկրների անունները (հատուկ անունները) միշտ գրվում են մեծատառով՝ «Italia»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'err_16',
    mode: 'error_detective',
    question: 'Encuentra el error: "A vosotros os gusta jugar al fútbol."',
    translation: 'Գտի՛ր սխալը. «A vosotros os gusta jugar al fútbol.» (Ուշադիր նայիր դերանուններին):',
    options: ['No hay error', 'gusta → gustan', 'os → les', 'al → a el'],
    correctAnswer: 'No hay error',
    explanation: 'Նախադասությունը ճիշտ է: «vosotros»-ին համապատասխանում է «os»-ը, և քանի որ գործողություն է դրված («jugar»), «gusta»-ն եզակի է։',
    points: 10,
    difficulty: 'hard'
  },
  {
    id: 'err_17',
    mode: 'error_detective',
    question: 'Encuentra el error: "Tengo quince años y soy nacido en Armenia."',
    translation: 'Գտի՛ր սխալը. «Tengo quince años y soy nacido en Armenia.»',
    options: ['soy → nací', 'tengo → soy', 'en → de', 'nacionalidad → Armenia'],
    correctAnswer: 'soy → nací',
    explanation: 'Ծնվելու փաստը նկարագրելիս օգտագործում ենք Pretérito Indefinido՝ «nací en Armenia» կամ «he nacido»:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'err_18',
    mode: 'error_detective',
    question: 'Encuentra el error: "¡No hables con la boca llena!" dijo mi madre.',
    translation: 'Գտի՛ր սխալը. «"¡No hables con la boca llena!" dijo mi madre.»',
    options: ['No hay error', 'hables → habla', 'llena → lleno', 'dijo → decía'],
    correctAnswer: 'No hay error',
    explanation: 'Ժխտական հրամայականը «no hables» ձևով լիովին ճիշտ է «tú»-ի համար։ Սխալ չկա։',
    points: 10,
    difficulty: 'hard'
  },
  {
    id: 'err_19',
    mode: 'error_detective',
    question: 'Encuentra el error: "Me voy a comprar un ordenador nuevo para mi."',
    translation: 'Գտի՛ր սխալը. «Me voy a comprar un ordenador nuevo para mi.»',
    options: ['mi → mí', 'para → por', 'ordenador → pantalla', 'un → el'],
    correctAnswer: 'mi → mí',
    explanation: 'Նախդիրից հետո անձնական դերանունը («ինձ համար») պետք է ունենա շեշտի նշան (tilde)՝ «mí», այլապես այն կդառնա «իմ» ստացական դերանունը:',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'err_20',
    mode: 'error_detective',
    question: 'Encuentra el error: "Nosotros fuimos al cine y después veíamos una peli."',
    translation: 'Գտի՛ր սխալը. «Nosotros fuimos al cine y después veíamos una peli.»',
    options: ['veíamos → vimos', 'fuimos → vamos', 'al → a el', 'peli → película'],
    correctAnswer: 'veíamos → vimos',
    explanation: 'Հաջորդական կարճ ավարտված գործողությունների համար անցյալում երկու դեպքում էլ պետք է լինի Pretérito Indefinido՝ «fuimos... y después vimos»:',
    points: 10,
    difficulty: 'hard'
  },

  // ==========================================
  // MODE: WHO AM I (Ո՞վ եմ ես) - 10 Questions
  // ==========================================
  {
    id: 'who_1',
    mode: 'who_am_i',
    question: '¿Quién soy? "Soy un animal grande. Vivo en la selva, tengo una trompa larga y orejas gigantes. ¿Qué soy?"',
    translation: 'Ո՞վ եմ ես. «Ես մեծ կենդանի եմ։ Ապրում եմ ջունգլիներում, ունեմ երկար կնճիթ և հսկայական ականջներ։ Ի՞նչ եմ ես»։',
    options: ['Un león', 'Un elefante', 'Un perro', 'Un gato'],
    correctAnswer: 'Un elefante',
    explanation: '«Trompa larga» (երկար կնճիթ) և «orejas gigantes» (հսկայական ականջներ) բնութագրում են փղին (elefante):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'who_2',
    mode: 'who_am_i',
    question: '¿Quién soy? "Trabajo en un hospital, llevo bata blanca y ayudo a los enfermos con medicinas. ¿Quién soy?"',
    translation: 'Ո՞վ եմ ես. «Աշխատում եմ հիվանդանոցում, կրում եմ սպիտակ խալաթ և դեղերով օգնում եմ հիվանդներին։ Ո՞վ եմ ես»։',
    options: ['Un profesor', 'Un bombero', 'Un médico', 'Un cocinero'],
    correctAnswer: 'Un médico',
    explanation: 'Հիվանդանոցում աշխատող և բժշկող անձը բժիշկն է («médico»):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'who_3',
    mode: 'who_am_i',
    question: '¿Quién soy? "Tengo muchas páginas, te cuento historias increíbles o te enseño cosas nuevas. Me puedes leer en la cama."',
    translation: 'Ո՞վ եմ ես. «Ունեմ շատ էջեր, պատմում եմ քեզ անհավանական պատմություններ կամ սովորեցնում նոր բաներ։ Կարող ես ինձ կարդալ անկողնում»։',
    options: ['Un libro', 'Un ordenador', 'Una televisión', 'Un móvil'],
    correctAnswer: 'Un libro',
    explanation: '«Páginas» (էջեր) և «leer» (կարդալ) բառերը բնութագրում են գրքին («el libro»):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'who_4',
    mode: 'who_am_i',
    question: '¿Quién soy? "Soy redondo, de cuero u otro material. Los jugadores de fútbol me dan patadas para meter un gol. ¿Qué soy?"',
    translation: 'Ո՞վ եմ ես. «Ես կլոր եմ, կաշվից կամ այլ նյութից։ Ֆուտբոլիստներն ինձ հարվածում են գոլ խփելու համար։ Ի՞նչ եմ ես»։',
    options: ['Un zapato', 'Un balón', 'Una red', 'Un guante'],
    correctAnswer: 'Un balón',
    explanation: 'Ֆուտբոլի կլոր գնդակը կոչվում է «el balón» կամ «la pelota»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'who_5',
    mode: 'who_am_i',
    question: '¿Quién soy? "Soy un medio de transporte. Tengo dos alas grandes, vuelo por el cielo y llevo a la gente muy lejos, cruzando océanos."',
    translation: 'Ո՞վ եմ ես. «Ես տրանսպորտի միջոց եմ։ Ունեմ երկու մեծ թև, թռչում եմ երկնքով և մարդկանց տանում եմ շատ հեռու՝ անցնելով օվկիանոսներ»։',
    options: ['Un tren', 'Un barco', 'Un avión', 'Un coche'],
    correctAnswer: 'Un avión',
    explanation: 'Թևեր ունեցող և երկնքով թռչող տրանսպորտը ինքնաթիռն է («un avión»):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'who_6',
    mode: 'who_am_i',
    question: '¿Quién soy? "Soy dulce, frío y me comen mucho en verano. Vengo en cono o en tarrina, con sabores como chocolate, fresa o vainilla."',
    translation: 'Ո՞վ եմ ես. «Քաղցր եմ, սառը, և ինձ շատ են ուտում ամռանը։ Լինում եմ կոնի կամ բաժակի մեջ՝ շոկոլադի, ելակի կամ վանիլի համերով»։',
    options: ['Un helado', 'Una sopa', 'Una tarta', 'Un fruta'],
    correctAnswer: 'Un helado',
    explanation: 'Ամռանը ուտվող սառը քաղցրավենիքը պաղպաղակն է («un helado»):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'who_7',
    mode: 'who_am_i',
    question: '¿Quién soy? "Soy un objeto que sirve para abrir las puertas cerradas con llave. Suelo estar en un llavero."',
    translation: 'Ո՞վ եմ ես. «Ես մի առարկա եմ, որը ծառայում է փակ դռները բացելու համար։ Սովորաբար լինում եմ բանալիների կապոցում»։',
    options: ['Una llave', 'Una puerta', 'Un martillo', 'Un bolso'],
    correctAnswer: 'Una llave',
    explanation: 'Դռները բացող առարկան բանալին է («la llave»):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'who_8',
    mode: 'who_am_i',
    question: '¿Quién soy? "Tengo cuatro patas, un respaldo para tu espalda y sirvo para que te sientes en la mesa a estudiar o comer."',
    translation: 'Ո՞վ եմ ես. «Ունեմ չորս ոտք, մեջքի հենակ և ծառայում եմ նրա համար, որ նստես սեղանի մոտ՝ սովորելու կամ ուտելու»։',
    options: ['Una mesa', 'Una silla', 'Una cama', 'Un sofá'],
    correctAnswer: 'Una silla',
    explanation: 'Նստելու համար նախատեսված 4 ոտքով կահույքը աթոռն է («la silla»):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'who_9',
    mode: 'who_am_i',
    question: '¿Quién soy? "Tengo doce números y tres saetas (agujas) que giran sin parar para decirte qué hora es. Estoy en la pared o en tu muñeca."',
    translation: 'Ո՞վ եմ ես. «Ունեմ տասներկու թվեր և երեք սլաքներ, որոնք պտտվում են անդադար, որպեսզի ասեն քեզ ժամը քանիսն է։ Լինում եմ պատին կամ դաստակին»։',
    options: ['Un móvil', 'Un mapa', 'Un ordenador', 'Un reloj'],
    correctAnswer: 'Un reloj',
    explanation: 'Ժամանակը ցույց տվող սլաքավոր սարքը ժամացույցն է («el reloj»):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'who_10',
    mode: 'who_am_i',
    question: '¿Quién soy? "Soy el lugar donde se guardan y se prestan los libros gratis. Tienes estar en silencio para estudiar allí."',
    translation: 'Ո՞վ եմ ես. «Այն վայրն եմ, որտեղ անվճար պահվում և տրվում են գրքեր։ Այնտեղ սովորելու համար պետք է լռություն պահպանես»։',
    options: ['Una biblioteca', 'Una librería', 'Una escuela', 'Un cine'],
    correctAnswer: 'Una biblioteca',
    explanation: 'Գրքեր պահելու և լուռ կարդալու անվճար հասարակական վայրը գրադարանն է («biblioteca»):',
    points: 10,
    difficulty: 'medium'
  },

  // ==========================================
  // MODE: STORY DICE (Պատմության խորանարդիկներ) - 10 Questions
  // ==========================================
  {
    id: 'dice_1',
    mode: 'story_dice',
    question: 'Dados: [perro, parque, correr] | Tiempo: Pretérito Indefinido. Elige la frase correcta:',
    translation: 'Զառեր՝ [շուն, այգի, վազել] | Ժամանակաձև՝ Pretérito Indefinido: Ընտրի՛ր ճիշտ նախադասությունը.',
    options: [
      'Ayer mi perro corrió muy rápido por el parque.',
      'Mi perro corre en el parque siempre.',
      'Ayer mi perro ha corrido por el parque.',
      'Mañana mi perro correrá por el parque.'
    ],
    correctAnswer: 'Ayer mi perro corrió muy rápido por el parque.',
    explanation: '«Corrió» բայաձևը Pretérito Indefinido-ն է, որը համապատասխանում է տրված պայմանին։',
    points: 15,
    difficulty: 'medium',
    diceWords: ['perro', 'parque', 'correr'],
    diceTense: 'Pretérito Indefinido'
  },
  {
    id: 'dice_2',
    mode: 'story_dice',
    question: 'Dados: [amigos, hamburguesa, comer] | Tiempo: Pretérito Perfecto. Elige la frase correcta:',
    translation: 'Զառեր՝ [ընկերներ, համբուրգեր, ուտել] | Ժամանակաձև՝ Pretérito Perfecto: Ընտրի՛ր ճիշտ նախադասությունը.',
    options: [
      'Hoy mis amigos comieron una hamburguesa riquísima.',
      'Hoy mis amigos han comido una hamburguesa riquísima.',
      'Mis amigos comían hamburguesas de pequeños.',
      'Mis amigos comerán hamburguesas mañana.'
    ],
    correctAnswer: 'Hoy mis amigos han comido una hamburguesa riquísima.',
    explanation: '«Han comido» բայաձևը Pretérito Perfecto-ն է (ներկայացնում է «hoy»-ով սկսվող գործողություն):',
    points: 15,
    difficulty: 'medium',
    diceWords: ['amigos', 'hamburguesa', 'comer'],
    diceTense: 'Pretérito Perfecto'
  },
  {
    id: 'dice_3',
    mode: 'story_dice',
    question: 'Dados: [hermano, libro, leer] | Tiempo: Pretérito Imperfecto. Elige la frase correcta:',
    translation: 'Զառեր՝ [եղբայր, գիրք, կարդալ] | Ժամանակաձև՝ Pretérito Imperfecto: Ընտրի՛ր ճիշտ նախադասությունը.',
    options: [
      'Mi hermano leyó un libro ayer por la tarde.',
      'De niño, mi hermano leía muchos libros de misterio.',
      'Mi hermano ha leído un libro hoy en su cuarto.',
      'Mi hermano lee un libro cada día.'
    ],
    correctAnswer: 'De niño, mi hermano leía muchos libros de misterio.',
    explanation: '«Leía»-ն Pretérito Imperfecto անցյալ շարունակական բայաձևն է, որը նկարագրում է մանկության սովորույթը։',
    points: 15,
    difficulty: 'medium',
    diceWords: ['hermano', 'libro', 'leer'],
    diceTense: 'Pretérito Imperfecto'
  },
  {
    id: 'dice_4',
    mode: 'story_dice',
    question: 'Dados: [yo, playa, ir] | Tiempo: Futuro Simple. Elige la frase correcta:',
    translation: 'Զառեր՝ [ես, լողափ, գնալ] | Ժամանակաձև՝ Futuro Simple: Ընտրի՛ր ճիշտ նախադասությունը.',
    options: [
      'Este año iré a la playa con toda mi familia.',
      'Fui a la playa el año pasado.',
      'He ido a la playa esta semana.',
      'Iba a la playa de pequeño todos los días.'
    ],
    correctAnswer: 'Este año iré a la playa con toda mi familia.',
    explanation: '«Iré»-ն «ir» բայի Futuro Simple (ապառնի) ժամանակաձևն է «yo»-ի համար։',
    points: 15,
    difficulty: 'easy',
    diceWords: ['yo', 'playa', 'ir'],
    diceTense: 'Futuro Simple'
  },
  {
    id: 'dice_5',
    mode: 'story_dice',
    question: 'Dados: [padres, maletas, hacer] | Tiempo: Pretérito Pluscuamperfecto. Elige la frase correcta:',
    translation: 'Զառեր՝ [ծնողներ, ճամպրուկներ, հավաքել] | Ժամանակաձև՝ Pretérito Pluscuamperfecto: Ընտրի՛ր ճիշտ նախադասությունը.',
    options: [
      'Mis padres hicieron las maletas ayer antes del viaje.',
      'Cuando llegué, mis padres ya habían hecho las maletas.',
      'Mis padres han hecho las maletas hoy.',
      'Mis padres harán las maletas mañana.'
    ],
    correctAnswer: 'Cuando llegué, mis padres ya habían hecho las maletas.',
    explanation: '«Habían hecho» բայաձևը Pretérito Pluscuamperfecto-ն է, որն արտահայտում է անցյալում նախորդող գործողություն։',
    points: 15,
    difficulty: 'hard',
    diceWords: ['padres', 'maletas', 'hacer'],
    diceTense: 'Pretérito Pluscuamperfecto'
  },
  {
    id: 'dice_6',
    mode: 'story_dice',
    question: 'Dados: [tú, deberes, hacer] | Tiempo: Imperativo Afirmativo (tú). Elige la frase correcta:',
    translation: 'Զառեր՝ [դու, տնայիններ, անել] | Ժամանակաձև՝ Imperativo Afirmativo (tú): Ընտրի՛ր ճիշտ նախադասությունը.',
    options: [
      '¡Haz los deberes ahora mismo antes de salir!',
      'Hiciste los deberes muy bien ayer.',
      'No hagas los deberes tan tarde.',
      'Harás los deberes mañana por la tarde.'
    ],
    correctAnswer: '¡Haz los deberes ahora mismo antes de salir!',
    explanation: '«Haz»-ը «hacer» բայի անկանոն դրական հրամայականն է «tú» դերանվան համար։',
    points: 15,
    difficulty: 'medium',
    diceWords: ['tú', 'deberes', 'hacer'],
    diceTense: 'Imperativo Afirmativo (tú)'
  },
  {
    id: 'dice_7',
    mode: 'story_dice',
    question: 'Dados: [nosotros, película, ver] | Tiempo: Pretérito Perfecto. Elige la frase correcta:',
    translation: 'Զառեր՝ [մենք, ֆիլմ, դիտել] | Ժամանակաձև՝ Pretérito Perfecto: Ընտրի՛ր ճիշտ նախադասությունը.',
    options: [
      'Esta tarde nosotros hemos visto una película española muy divertida.',
      'Ayer nosotros vimos una película estupenda.',
      'Nosotros veíamos pelis los fines de semana.',
      'Nosotros veremos una peli mañana.'
    ],
    correctAnswer: 'Esta tarde nosotros hemos visto una película española muy divertida.',
    explanation: '«Hemos visto»-ն Pretérito Perfecto-ն է (իրականացվել է «esta tarde»՝ այսօր կեսօրից հետո)։',
    points: 15,
    difficulty: 'medium',
    diceWords: ['nosotros', 'película', 'ver'],
    diceTense: 'Pretérito Perfecto'
  },
  {
    id: 'dice_8',
    mode: 'story_dice',
    question: 'Dados: [chicos, español, hablar] | Tiempo: Imperativo Negativo (vosotros). Elige la frase correcta:',
    translation: 'Զառեր՝ [երեխաներ, իսպաներեն, խոսել] | Ժամանակաձև՝ Imperativo Negativo (vosotros): Ընտրի՛ր ճիշտ նախադասությունը.',
    options: [
      '¡No habléis en inglés, ahora hablad en español!',
      'Habláis español muy bien en clase.',
      'Ayer los chicos hablaron en español.',
      'Mañana ellos hablarán con la profesora.'
    ],
    correctAnswer: '¡No habléis en inglés, ahora hablad en español!',
    explanation: '«No habléis»-ը «vosotros» դերանվան ժխտական հրամայական ձևն է (Subjuntivo-ով):',
    points: 15,
    difficulty: 'hard',
    diceWords: ['chicos', 'español', 'hablar'],
    diceTense: 'Imperativo Negativo (vosotros)'
  },
  {
    id: 'dice_9',
    mode: 'story_dice',
    question: 'Dados: [yo, casa, comprar] | Tiempo: Futuro Simple. Elige la frase correcta:',
    translation: 'Զառեր՝ [ես, տուն, գնել] | Ժամանակաձև՝ Futuro Simple: Ընտրի՛ր ճիշտ նախադասությունը.',
    options: [
      'Cuando sea mayor, compraré una casa preciosa en Madrid.',
      'He comprado una casa hoy.',
      'Compré una casa el mes pasado.',
      'Compraba casas cuando vivía allí.'
    ],
    correctAnswer: 'Cuando sea mayor, compraré una casa preciosa en Madrid.',
    explanation: '«Compraré»-ն «comprar» բայի Futuro Simple (ապառնի) ժամանակաձևն է «yo»-ի համար։',
    points: 15,
    difficulty: 'easy',
    diceWords: ['yo', 'casa', 'comprar'],
    diceTense: 'Futuro Simple'
  },
  {
    id: 'dice_10',
    mode: 'story_dice',
    question: 'Dados: [ella, carta, escribir] | Tiempo: Pretérito Indefinido. Elige la frase correcta:',
    translation: 'Զառեր՝ [նա, նամակ, գրել] | Ժամանակաձև՝ Pretérito Indefinido: Ընտրի՛ր ճիշտ նախադասությունը.',
    options: [
      'Ella escribió una carta larga a sus abuelos ayer.',
      'Ella ha escrito una carta hoy.',
      'Ella escribía muchas cartas antes.',
      'Ella escribirá una carta mañana.'
    ],
    correctAnswer: 'Ella escribió una carta larga a sus abuelos ayer.',
    explanation: '«Escribió»-ն «escribir» բայի Pretérito Indefinido (անցյալ կատարյալ) ժամանակաձևն է «ella»-ի համար։',
    points: 15,
    difficulty: 'medium',
    diceWords: ['ella', 'carta', 'escribir'],
    diceTense: 'Pretérito Indefinido'
  }
];

// We can append more vocabulary-based questions to support up to 100 questions.
// Let's generate another 20 questions on traveling vocabulary or general present tense vocabulary to complete the exact balance of 100.
export const extraTravelAndVocabQuestions: Question[] = [
  {
    id: 'tr_ex_1',
    mode: 'travel_espana',
    question: 'En el restaurante: Tomamos paella. ¿Nos trae unos ______ para comer, por favor?',
    translation: 'Ռեստորանում. Մենք պաելյա ենք ուտում։ Կբերե՞ք պատառաքաղներ ուտելու համար, խնդրում եմ։',
    options: ['tenedores', 'vasos', 'platos', 'servilletas'],
    correctAnswer: 'tenedores',
    explanation: '«Tenedores» նշանակում է պատառաքաղներ։ «Vasos»-ը բաժակներն են, «servilletas»-ը՝ անձեռոցիկները։',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tr_ex_2',
    mode: 'travel_espana',
    question: 'En el hotel: La llave no funciona. ¿Me puede dar otra ______?',
    translation: 'Հյուրանոցում. Բանալին չի աշխատում։ Կարո՞ղ եք ինձ այլ բանալի տալ։',
    options: ['tarjeta / llave', 'puerta', 'maleta', 'ventana'],
    correctAnswer: 'tarjeta / llave',
    explanation: 'Հյուրանոցներում օգտագործում են էլեկտրոնային քարտ-բանալիներ (tarjeta / llave):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_ex_3',
    mode: 'travel_espana',
    question: 'En el restaurante: De postre me gustaría tomar ______ de chocolate.',
    translation: 'Ռեստորանում. Որպես աղանդեր կցանկանայի ուտել շոկոլադե տորթ։',
    options: ['un flan', 'una tarta', 'una ensalada', 'un pescado'],
    correctAnswer: 'una tarta',
    explanation: '«Una tarta de chocolate» նշանակում է շոկոլադե տորթ (flan-ը կրեմ-կարամելն է):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_ex_4',
    mode: 'travel_espana',
    question: 'En el transporte: ¿A qué hora ______ el tren para Sevilla?',
    translation: 'Տրանսպորտում. Ժամը քանիսի՞ն է մեկնում (շարժվում) Սևիլյայի գնացքը։',
    options: ['sale', 'entra', 'viaja', 'vuela'],
    correctAnswer: 'sale',
    explanation: 'Տրանսպորտի մեկնումն արտահայտվում է «salir» բայով (el tren sale):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_ex_5',
    mode: 'travel_espana',
    question: 'En la tienda: Me encantan estos zapatos. ¿Puedo ______?',
    translation: 'Խանութում. Ինձ շատ դուր եկան այս կոշիկները։ Կարո՞ղ եմ դրանք փորձել։',
    options: ['probármelos', 'comprármelo', 'verlo', 'venderlos'],
    correctAnswer: 'probármelos',
    explanation: '«Probárse» նշանակում է հագուստ կամ կոշիկ փորձել, «zapatos»-ի համար՝ «probármelos»:',
    points: 10,
    difficulty: 'hard'
  },
  {
    id: 'tr_ex_6',
    mode: 'travel_espana',
    question: 'En el aeropuerto: ¿Dónde está la pantalla de las ______ de vuelos?',
    translation: 'Օդանավակայանում. Որտե՞ղ է թռիչքների մեկնման/ժամանման ցուցատախտակը։',
    options: ['salidas', 'puertas', 'tiendas', 'maletas'],
    correctAnswer: 'salidas',
    explanation: 'Օդանավակայանում մեկնումն արտահայտվում է «salidas» բառով։',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'tr_ex_7',
    mode: 'travel_espana',
    question: 'En el hotel: Queremos una habitación doble con dos ______ individuales.',
    translation: 'Հյուրանոցում. Մենք ցանկանում ենք երկտեղանոց սենյակ երկու առանձին մահճակալներով։',
    options: ['camas', 'baños', 'mesas', 'ventanas'],
    correctAnswer: 'camas',
    explanation: '«Dos camas individuales» նշանակում է երկու առանձին մեկտեղանոց մահճակալներ։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_ex_8',
    mode: 'travel_espana',
    question: 'En la calle: Para ir al museo: siga ______ por esta calle y luego gire a la derecha.',
    translation: 'Փողոցում. Թանգարան գնալու համար. գնացե՛ք ուղիղ այս փողոցով, ապա թեքվե՛ք աջ։',
    options: ['recto', 'cerca', 'atrás', 'lejos'],
    correctAnswer: 'recto',
    explanation: '«Siga recto» նշանակում է շարունակեք ուղիղ գնալ։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_ex_9',
    mode: 'travel_espana',
    question: 'En el restaurante: No bebo alcohol. Para mí, un vaso de ______ fresca, por favor.',
    translation: 'Ռեստորանում. Ես ալկոհոլ չեմ խմում։ Ինձ համար մեկ բաժակ սառը ջուր, խնդրում եմ։',
    options: ['agua', 'vino', 'sangría', 'cerveza'],
    correctAnswer: 'agua',
    explanation: 'Տրված տարբերակներից միակ ոչ ալկոհոլային ըմպելիքը ջուրն է («agua»):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'tr_ex_10',
    mode: 'travel_espana',
    question: 'En el transporte: Este autobús tiene una ______ en Plaza Cataluña.',
    translation: 'Տրանսպորտում. Այս ավտոբուսը ունի կանգառ Կատալոնիա հրապարակում։',
    options: ['parada', 'estación', 'aeropuerto', 'vía'],
    correctAnswer: 'parada',
    explanation: 'Ավտոբուսի կամ տրամվայի կանգառը կոչվում է «la parada» (խոսակցական՝ parada de autobús):',
    points: 10,
    difficulty: 'easy'
  },
  // Extra questions on General grammar/times to secure exactly 100 total
  {
    id: 'gen_1',
    mode: 'times_battle',
    question: 'Mañana yo ______ (ir) a jugar tenis con mi padre.',
    translation: 'Վաղը ես գնալու եմ թենիս խաղալու հայրիկիս հետ։',
    options: ['iré', 'fui', 'iba', 'he ido'],
    correctAnswer: 'iré',
    explanation: '«Mañana» (վաղը) բառը ապառնի ժամանակի ցուցիչ է, ուստի «ir» բայը «yo» դերանվան համար կլինի «iré» (Futuro Simple):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'gen_2',
    mode: 'times_battle',
    question: 'Nosotros ______ (estudiar) español desde hace un año.',
    translation: 'Մենք մեկ տարի է, ինչ սովորում ենք իսպաներեն։',
    options: ['estudiamos', 'estudiamos', 'estudiábamos', 'estudiaremos'],
    correctAnswer: 'estudiamos',
    explanation: 'Լեզուն սովորում ենք ներկայում (այս պահին դեռ շարունակվում է), օգտագործվում է Presente (estudiamos):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'gen_3',
    mode: 'times_battle',
    question: 'Ayer ellos ______ (comprar) las entradas para el concierto.',
    translation: 'Երեկ նրանք գնեցին համերգի տոմսերը։',
    options: ['compraron', 'han comprado', 'compraban', 'comprarán'],
    correctAnswer: 'compraron',
    explanation: '«Ayer» (երեկ) ցուցիչի դեպքում օգտագործվում է Pretérito Indefinido (compraron) «ellos»-ի համար։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'gen_4',
    mode: 'times_battle',
    question: 'El mes de mayo nosotros ______ (viajar) a Barcelona.',
    translation: 'Մայիս ամսին մենք կճանապարհորդենք Բարսելոնա։',
    options: ['viajaremos', 'viajamos', 'viajábamos', 'viajarían'],
    correctAnswer: 'viajaremos',
    explanation: 'Խոսքը վերաբերում է ապագա իրադարձությանը՝ Futuro Simple (viajaremos) «nosotros»-ի համար:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'gen_5',
    mode: 'times_battle',
    question: 'Mi abuela siempre ______ (preparar) pasteles deliciosos los domingos.',
    translation: 'Տատիկս միշտ համեղ թխվածքներ էր պատրաստում կիրակի օրերին։',
    options: ['preparaba', 'preparó', 'ha preparado', 'preparará'],
    correctAnswer: 'preparaba',
    explanation: 'Անցյալում կանոնավոր կրկնվող գործողությունները նկարագրվում են Pretérito Imperfecto-ով (preparaba):',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'gen_6',
    mode: 'times_battle',
    question: 'Yo ya ______ (ver) esa película tres veces en mi vida.',
    translation: 'Ես արդեն երեք անգամ տեսել եմ այդ ֆիլմը իմ կյանքում։',
    options: ['he visto', 'vi', 'veía', 'veré'],
    correctAnswer: 'he visto',
    explanation: 'Կյանքի փորձի նկարագրությունը առանց կոնկրետ ժամանակային սահմանափակման կատարվում է Pretérito Perfecto-ով (he visto):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'gen_7',
    mode: 'times_battle',
    question: '¿Tú ______ (conocer) a Messi en persona alguna vez?',
    translation: 'Դու երբևէ անձամբ տեսե՞լ (ճանաչե՞լ) ես Մեսսիին։',
    options: ['has conocido', 'conociste', 'conocías', 'conocerás'],
    correctAnswer: 'has conocido',
    explanation: '«Alguna vez» (երբևէ) արտահայտության դեպքում օգտագործվում է Pretérito Perfecto-ն (has conocido):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'gen_8',
    mode: 'times_battle',
    question: 'El sábado pasado yo ______ (perder) mi móvil en la discoteca.',
    translation: 'Անցյալ շաբաթ օրը ես կորցրեցի հեռախոսս դիսկոտեկում։',
    options: ['perdí', 'he perdido', 'perdía', 'perderé'],
    correctAnswer: 'perdí',
    explanation: '«El sábado pasado»-ն պահանջում է Pretérito Indefinido (perdí) «yo» դերանվան համար։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'gen_9',
    mode: 'times_battle',
    question: 'Cuando nosotros ______ (llegar) a casa, ya cenamos.',
    translation: 'Երբ մենք տուն հասանք (անցյալում ավարտված պահ), արդեն ընթրել էինք։',
    options: ['llegamos', 'hemos llegado', 'llegábamos', 'llegaremos'],
    correctAnswer: 'llegamos',
    explanation: 'Անցյալ միանվագ գործողության համար կիրառվում է Pretérito Indefinido-ն (llegamos):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'gen_10',
    mode: 'times_battle',
    question: 'Antes de acostarse, mi hermano ______ (leer) un cómic.',
    translation: 'Քնելուց առաջ եղբայրս կոմիքս էր կարդում (կարդաց)։',
    options: ['leyó', 'ha leído', 'leía', 'lee'],
    correctAnswer: 'leyó',
    explanation: 'Գործողությունը տեղի է ունեցել անցյալում՝ որպես ավարտված փաստ (leyó):',
    points: 10,
    difficulty: 'medium'
  },
  // Additional Rapid and Secret door specific queries / general vocab to round up
  {
    id: 'vocab_1',
    mode: 'rapid_response',
    question: '¿Cuál es el contrario de "frío"?',
    translation: 'Ո՞րն է «frío» (սառը) բառի հականիշը։',
    options: ['Caliente', 'Grande', 'Fácil', 'Rápido'],
    correctAnswer: 'Caliente',
    explanation: '«Caliente» նշանակում է տաք, որը հանդիսանում է «frío»-ի (սառը) հականիշը։',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'vocab_2',
    mode: 'rapid_response',
    question: 'Si hoy es martes, ¿qué día es pasado mañana?',
    translation: 'Եթե այսօր երեքշաբթի է, ո՞ր օրն է վաղը չէ մյուս օրը (pasado mañana)։',
    options: ['Jueves', 'Miércoles', 'Viernes', 'Lunes'],
    correctAnswer: 'Jueves',
    explanation: 'Եթե այսօր երեքշաբթի է (martes), ապա վաղը չորեքշաբթի է (miércoles), իսկ վաղը չէ մյուս օրը՝ հինգշաբթի (jueves):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'vocab_3',
    mode: 'rapid_response',
    question: '¿Qué fruta es amarilla y les gusta mucho a los monos?',
    translation: 'Ո՞ր միրգն է դեղին և շատ սիրված կապիկների կողմից։',
    options: ['El plátano', 'La manzana', 'La naranja', 'La fresa'],
    correctAnswer: 'El plátano',
    explanation: 'Դեղին միրգը, որը սիրում են կապիկները, բանանն է («el plátano»):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'vocab_4',
    mode: 'rapid_response',
    question: '¿Cómo se dice "escuela" en español?',
    translation: 'Ինչպե՞ս է իսպաներեն «դպրոց»-ը։',
    options: ['Colegio / Escuela', 'Oficina', 'Tienda', 'Parque'],
    correctAnswer: 'Colegio / Escuela',
    explanation: 'Դպրոցը կոչվում է «el colegio» կամ «la escuela»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'vocab_5',
    mode: 'rapid_response',
    question: '¿Qué instrumento se toca con las manos y tiene teclas negras y blancas?',
    translation: 'Ո՞ր գործիքն են նվագում ձեռքերով, որն ունի սև ու սպիտակ ստեղներ։',
    options: ['El piano', 'La guitarra', 'La flauta', 'El tambor'],
    correctAnswer: 'El piano',
    explanation: 'Սև և սպիտակ ստեղներ ունեցող գործիքը դաշնամուրն է («el piano»):',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'vocab_6',
    mode: 'rapid_response',
    question: '¿Qué verdura se usa tradicionalmente para hacer la tortilla española?',
    translation: 'Ո՞ր բանջարեղենն է ավանդաբար օգտագործվում իսպանական տորտիլյա պատրաստելու համար։',
    options: ['La patata', 'El tomate', 'La zanahoria', 'La lechuga'],
    correctAnswer: 'La patata',
    explanation: 'Ավանդական Tortilla Española-ն պատրաստվում է կարտոֆիլով («la patata») և ձվով։',
    points: 10,
    difficulty: 'medium'
  },
  {
    id: 'vocab_7',
    mode: 'secret_door',
    question: 'Completa la frase: "La madre de mi madre es mi ______."',
    translation: 'Լրացրո՛ւ նախադասությունը. «Մայրիկիս մայրը իմ ______ է։»',
    options: ['abuela', 'tía', 'prima', 'hermana'],
    correctAnswer: 'abuela',
    explanation: 'Մոր մայրը տատիկն է՝ «la abuela»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'vocab_8',
    mode: 'secret_door',
    question: 'Completa: "El hijo de mi tío es mi ______."',
    translation: 'Լրացրո՛ւ. «Հորեղբորս/քեռուս տղան իմ ______ է։»',
    options: ['primo', 'hermano', 'sobrino', 'padre'],
    correctAnswer: 'primo',
    explanation: 'Հորեղբոր կամ քեռու որդին զարմիկն է՝ «el primo»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'vocab_9',
    mode: 'secret_door',
    question: '¿Qué hacemos por la noche en la cama?',
    translation: 'Ի՞նչ ենք անում գիշերը անկողնում։',
    options: ['Dormir', 'Estudiar', 'Jugar fútbol', 'Cocinar'],
    correctAnswer: 'Dormir',
    explanation: 'Գիշերը անկողնում քնում ենք՝ «dormir»:',
    points: 10,
    difficulty: 'easy'
  },
  {
    id: 'vocab_10',
    mode: 'secret_door',
    question: '¿Dónde compramos el pan calientito por la mañana?',
    translation: 'Որտե՞ղ ենք առավոտյան գնում տաք հացը։',
    options: ['En la panadería', 'En la biblioteca', 'En la farmacia', 'En el hotel'],
    correctAnswer: 'En la panadería',
    explanation: 'Տաք հաց գնում ենք հացաբուլկեղենի խանութից՝ «la panadería»:',
    points: 10,
    difficulty: 'easy'
  }
];

export const allQuestions: Question[] = [
  ...initialQuestions,
  ...extraTravelAndVocabQuestions
];
