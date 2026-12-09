/*! Everlife Events — teen (11–17) plus a chained school follow-up. window.EVERLIFE_EVENTS */
(function () {
  "use strict";
  const L = (en, es, pt) => ({ en: en, es: es, pt: pt });
  const P = (window.EVERLIFE_EVENTS = window.EVERLIFE_EVENTS || []);

  P.push(
    {
      id: "teen_growth_spurt",
      cat: "teen",
      tag: "Life",
      icon: "emoji/1f4c8.png",
      age: [11, 15],
      weight: 4,
      cooldown: 20,
      once: true,
      npc: "none",
      title: L("Growth Spurt", "Estirón", "Estirão"),
      text: L(
        "Your clothes stop fitting overnight, your voice cracks, and the mirror feels like a stranger.",
        "Tu ropa deja de quedarte de un día para otro, tu voz se quiebra y el espejo parece un extraño.",
        "Suas roupas deixam de servir da noite para o dia, sua voz falha e o espelho parece um estranho.",
      ),
      choices: [
        {
          label: L("Own the awkwardness", "Aceptar lo incómodo", "Assumir o constrangimento"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You joke about it and slowly feel more comfortable in your own skin.",
                "Bromeas al respecto y poco a poco te sientes más cómodo contigo mismo.",
                "Você brinca sobre isso e aos poucos se sente mais confortável consigo mesmo.",
              ),
              effects: { confidence: 5, happiness: 3, looks: 2 },
            },
          ],
        },
        {
          label: L("Hide in baggy clothes", "Esconderte en ropa holgada", "Se esconder em roupas largas"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You blend into the background, but you stop looking people in the eye.",
                "Te mezclas con el fondo, pero dejas de mirar a la gente a los ojos.",
                "Você se mistura ao fundo, mas para de olhar as pessoas nos olhos.",
              ),
              effects: { confidence: -3, happiness: -2, stress: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_first_crush",
      cat: "teen",
      tag: "Love",
      icon: "emoji/1f48d.png",
      age: [12, 17],
      weight: 4,
      cooldown: 12,
      npc: "classmate",
      title: L("First Crush", "Primer flechazo", "Primeira paixão"),
      text: L(
        "You can't stop glancing at {first} during class. Your notes are full of doodles.",
        "No puedes dejar de mirar a {first} en clase. Tus apuntes están llenos de garabatos.",
        "Você não consegue parar de olhar para {first} na aula. Suas anotações estão cheias de rabiscos.",
      ),
      choices: [
        {
          label: L("Tell them how you feel", "Decirle lo que sientes", "Contar o que sente"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "{first} blushes and says {he}'s felt the same way.",
                "{first} se sonroja y dice que siente lo mismo.",
                "{first} cora e diz que sente o mesmo.",
              ),
              effects: { happiness: 9, confidence: 5, newLover: true },
            },
            {
              weight: 0.5,
              text: L(
                "{first} smiles awkwardly and says {he} only sees you as a friend.",
                "{first} sonríe con incomodidad y dice que solo te ve como amigo.",
                "{first} sorri sem graça e diz que só vê você como amigo.",
              ),
              effects: { happiness: -4, confidence: -2, relationship: 2 },
            },
          ],
        },
        {
          label: L("Keep it secret", "Mantenerlo en secreto", "Manter em segredo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You write {him} a note but never send it, and the feeling fades.",
                "Le escribes una nota a {him} pero nunca la envías, y el sentimiento se desvanece.",
                "Você escreve um bilhete para {him} mas nunca envia, e o sentimento passa.",
              ),
              effects: { happiness: -1, confidence: -1, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_party_invite",
      cat: "teen",
      tag: "Social",
      icon: "emoji/1f37a.png",
      age: [14, 17],
      weight: 5,
      cooldown: 5,
      npc: "friend",
      title: L("Party Invite", "Invitación a una fiesta", "Convite para festa"),
      text: L(
        "{first} says there's a party this weekend while the parents are away. Everyone will be there.",
        "{first} dice que hay una fiesta este fin de semana mientras los padres no están. Todos irán.",
        "{first} diz que tem uma festa neste fim de semana enquanto os pais não estão. Todo mundo vai.",
      ),
      choices: [
        {
          label: L("Go and let loose", "Ir y divertirte", "Ir e se soltar"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You dance badly, laugh until your ribs hurt, and become closer friends.",
                "Bailas mal, te ríes hasta que te duelen las costillas y se hacen más amigos.",
                "Você dança mal, ri até doer as costelas e fica mais amigo de {first}.",
              ),
              effects: { happiness: 8, relationship: 5, health: -2 },
            },
            {
              weight: 0.4,
              text: L(
                "The party gets out of hand and someone's parents call the police.",
                "La fiesta se descontrola y los padres de alguien llaman a la policía.",
                "A festa sai do controle e os pais de alguém chamam a polícia.",
              ),
              effects: { happiness: 2, stress: 6, confidence: 1 },
            },
          ],
        },
        {
          label: L("Stay home", "Quedarte en casa", "Ficar em casa"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You hear about the party all week. Part of you is glad you skipped it.",
                "Escuchas sobre la fiesta toda la semana. Una parte de ti se alegra de no haber ido.",
                "Você ouve sobre a festa a semana toda. Parte de você fica feliz por ter faltado.",
              ),
              effects: { happiness: -2, smarts: 2, relationship: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_first_job",
      cat: "teen",
      tag: "Work",
      icon: "emoji/1f4bc.png",
      age: [14, 17],
      weight: 4,
      cooldown: 10,
      npc: "none",
      when: (c) => !c.job && !c.partJob,
      title: L("Help Wanted", "Se busca empleado", "Vaga de emprego"),
      text: L(
        "A local shop has a Help Wanted sign in the window and a manager who looks desperate.",
        "Una tienda local tiene un cartel de Se busca empleado y un gerente que parece desesperado.",
        "Uma loja local tem um anúncio de Vaga de emprego e um gerente que parece desesperado.",
      ),
      choices: [
        {
          label: L("Apply for the job", "Solicitar el empleo", "Se candidatar à vaga"),
          outcomes: [
            {
              weight: 0.75,
              text: L(
                "The manager hires you on the spot. Your first paycheck is closer than it feels.",
                "El gerente te contrata en el acto. Tu primer sueldo está más cerca de lo que parece.",
                "O gerente contrata você na hora. Seu primeiro salário está mais perto do que parece.",
              ),
              effects: { jobOffer: "parttime", happiness: 4, confidence: 3 },
            },
            {
              weight: 0.25,
              text: L(
                "They take your number but never call back.",
                "Toman tu número pero nunca llaman.",
                "Eles pegam seu número mas nunca ligam.",
              ),
              effects: { happiness: -3, stress: 2 },
            },
          ],
        },
        {
          label: L("Keep your free time", "Conservar tu tiempo libre", "Manter seu tempo livre"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You spend the summer sleeping in and hanging out instead.",
                "Pasas el verano durmiendo hasta tarde y saliendo con amigos.",
                "Você passa o verão dormindo até tarde e saindo com amigos.",
              ),
              effects: { happiness: 3, health: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_driving_lesson",
      cat: "teen",
      tag: "Family",
      icon: "emoji/1f697.png",
      age: [15, 17],
      weight: 4,
      cooldown: 20,
      once: true,
      npc: "parent",
      title: L("Driving Lesson", "Clase de manejo", "Aula de direção"),
      text: L(
        "Your {role} tosses you the keys in an empty parking lot. The wheel feels huge.",
        "Tu {role} te lanza las llaves en un estacionamiento vacío. El volante se siente enorme.",
        "Seu {role} joga as chaves para você num estacionamento vazio. O volante parece enorme.",
      ),
      choices: [
        {
          label: L("Take it seriously", "Tomártelo en serio", "Levar a sério"),
          outcomes: [
            {
              weight: 0.8,
              text: L(
                "You stall twice, then drive a perfect circle. Your {role} looks proud.",
                "Se te apaga dos veces, luego das un círculo perfecto. Tu {role} se ve orgulloso.",
                "Você apaga duas vezes, depois faz um círculo perfeito. Seu {role} parece orgulhoso.",
              ),
              effects: { confidence: 5, happiness: 4, relationship: 3, smarts: 2 },
            },
            {
              weight: 0.2,
              text: L(
                "You hit the curb hard. Your {role} grips the door handle and calls it a day.",
                "Golpeas el bordillo con fuerza. Tu {role} se agarra de la puerta y termina la lección.",
                "Você bate forte na guia. Seu {role} se agarra à porta e encerra a aula.",
              ),
              effects: { happiness: -2, confidence: -1, relationship: -1 },
            },
          ],
        },
        {
          label: L("Show off", "Presumir", "Se exibir"),
          outcomes: [
            {
              weight: 0.4,
              text: L(
                "You floor it and actually handle the turn. Your {role} exhales.",
                "Pisas a fondo y logras el giro. Tu {role} exhala.",
                "Você acelera e consegue fazer a curva. Seu {role} solta o ar.",
              ),
              effects: { confidence: 6, happiness: 5, health: -2 },
            },
            {
              weight: 0.6,
              text: L(
                "You clip a cone and nearly a parked car. The lesson ends early.",
                "Rozas un cono y casi un auto estacionado. La lección termina antes.",
                "Você acerta um cone e quase um carro estacionado. A aula termina cedo.",
              ),
              effects: { happiness: -4, health: -3, relationship: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_exam_pressure",
      cat: "teen",
      tag: "School",
      icon: "emoji/1f4da.png",
      age: [14, 17],
      weight: 5,
      cooldown: 4,
      npc: "teacher",
      boost: (c) => (c.school && c.school.grades < 55 ? 1.8 : 0.8),
      title: L("Finals Week", "Semana de exámenes", "Semana de provas"),
      text: L(
        "Finals are tomorrow and you have barely opened the book. Your teacher warns you.",
        "Los exámenes son mañana y apenas abriste el libro. Tu maestro te advierte.",
        "As provas são amanhã e você mal abriu o livro. Seu professor avisa.",
      ),
      choices: [
        {
          label: L("Cram all night", "Estudiar toda la noche", "Estudar a noite toda"),
          outcomes: [
            {
              weight: 0.65,
              text: L(
                "You pass with a decent grade, then sleep for fourteen hours.",
                "Apruebas con una nota decente, luego duermes catorce horas.",
                "Você passa com uma nota decente, depois dorme catorze horas.",
              ),
              effects: { grades: 5, smarts: 2, health: -4, stress: 4 },
            },
            {
              weight: 0.35,
              text: L(
                "You fall asleep on page ten and bomb the test anyway.",
                "Te duermes en la página diez y arruinas el examen igual.",
                "Você dorme na página dez e vai mal na prova mesmo assim.",
              ),
              effects: { grades: -5, health: -2, happiness: -4, stress: 5 },
            },
          ],
        },
        {
          label: L("Accept the consequences", "Aceptar las consecuencias", "Aceitar as consequências"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You go in cold, fail, and promise yourself never to do that again.",
                "Entras sin preparación, fallas y te prometes no volver a hacerlo.",
                "Você entra sem preparo, é reprovado e promete nunca mais fazer isso.",
              ),
              effects: { grades: -8, happiness: -5, smarts: 2, setFlags: { warned: true } },
            },
          ],
        },
      ],
    },
    {
      id: "teen_peer_pressure",
      cat: "teen",
      tag: "Social",
      icon: "emoji/1f46e.png",
      age: [13, 17],
      weight: 3,
      cooldown: 10,
      npc: "friend",
      title: L("Peer Pressure", "Presión del grupo", "Pressão do grupo"),
      text: L(
        "{first} dares you to slip something into your bag at the corner store.",
        "{first} te reta a meter algo en tu bolso en la tienda de la esquina.",
        "{first} desafia você a esconder algo na mochila na loja da esquina.",
      ),
      choices: [
        {
          label: L("Do it", "Hacerlo", "Fazer"),
          outcomes: [
            {
              weight: 0.45,
              text: L(
                "You walk out unnoticed, heart pounding, and feel ten feet tall.",
                "Sales sin que te noten, con el corazón acelerado, y te sientes invencible.",
                "Você sai sem ser notado, coração acelerado, e se sente invencível.",
              ),
              effects: { happiness: 3, confidence: 3, stress: 4, setFlags: { risk_taker: true } },
            },
            {
              weight: 0.55,
              text: L(
                "A clerk grabs your arm. Your parents get a very long phone call.",
                "Un empleado te agarra del brazo. Tus padres reciben una llamada muy larga.",
                "Um funcionário segura seu braço. Seus pais recebem uma ligação bem longa.",
              ),
              effects: { happiness: -7, stress: 8, relationship: -4, money: -120 },
            },
          ],
        },
        {
          label: L("Refuse", "Negarte", "Recusar"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "{first} rolls {his} eyes but respects you a little more.",
                "{first} pone los ojos en blanco pero te respeta un poco más.",
                "{first} revira os olhos mas te respeita um pouco mais.",
              ),
              effects: { confidence: 3, relationship: 1, happiness: -1 },
            },
            {
              weight: 0.4,
              text: L(
                "{first} calls you a coward in front of everyone.",
                "{first} te llama cobarde delante de todos.",
                "{first} chama você de covarde na frente de todos.",
              ),
              effects: { happiness: -4, confidence: -3, relationship: -3 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_social_media",
      cat: "teen",
      tag: "Social",
      icon: "emoji/1f4f1.png",
      age: [13, 17],
      weight: 5,
      cooldown: 4,
      npc: "classmate",
      title: L("Going Viral", "Hacerse viral", "Viralizar"),
      text: L(
        "Someone filmed you tripping in the hallway. The clip already has hundreds of views.",
        "Alguien te grabó tropezando en el pasillo. El video ya tiene cientos de vistas.",
        "Alguém filmou você tropeçando no corredor. O vídeo já tem centenas de visualizações.",
      ),
      choices: [
        {
          label: L("Post a funny reply", "Responder con humor", "Responder com humor"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "Your self-deprecating joke gets even more likes than the clip.",
                "Tu broma autocrítica recibe más me gusta que el video.",
                "Sua piada autodepreciativa recebe mais curtidas que o vídeo.",
              ),
              effects: { happiness: 5, confidence: 4, popularity: 3 },
            },
            {
              weight: 0.4,
              text: L(
                "Nobody laughs and the comments get meaner.",
                "Nadie se ríe y los comentarios se vuelven más crueles.",
                "Ninguém ri e os comentários ficam mais maldosos.",
              ),
              effects: { happiness: -5, confidence: -3, stress: 5 },
            },
          ],
        },
        {
          label: L("Report it and log off", "Reportarlo y desconectarte", "Denunciar e sair"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The video comes down. You feel calmer for a few days.",
                "El video desaparece. Te sientes más tranquilo unos días.",
                "O vídeo sai do ar. Você se sente mais calmo por alguns dias.",
              ),
              effects: { stress: -4, happiness: 1, confidence: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_school_dance",
      cat: "teen",
      tag: "Social",
      icon: "emoji/1f3b5.png",
      age: [14, 17],
      weight: 4,
      cooldown: 8,
      npc: "classmate",
      title: L("School Dance", "Baile escolar", "Baile da escola"),
      text: L(
        "The gym is decorated with streamers and bad lighting. {first} is standing alone by the punch.",
        "El gimnasio está decorado con serpentinas y mala iluminación. {first} está solo junto al ponche.",
        "O ginásio está decorado com serpentinas e luz ruim. {first} está sozinho perto do ponche.",
      ),
      choices: [
        {
          label: L("Ask them to dance", "Invitarlos a bailar", "Chamar para dançar"),
          outcomes: [
            {
              weight: 0.55,
              text: L(
                "{first} takes your hand and the night turns into something you'll remember.",
                "{first} toma tu mano y la noche se convierte en algo que recordarás.",
                "{first} pega sua mão e a noite se torna algo que você vai lembrar.",
              ),
              effects: { happiness: 8, confidence: 5, relationship: 6 },
            },
            {
              weight: 0.45,
              text: L(
                "{first} says no, gently, and you spend the rest of the dance with your friends.",
                "{first} dice que no, con amabilidad, y pasas el resto del baile con tus amigos.",
                "{first} diz não, com gentileza, e você passa o resto do baile com seus amigos.",
              ),
              effects: { happiness: -3, confidence: -1, relationship: 1 },
            },
          ],
        },
        {
          label: L("Stay with your friends", "Quedarte con tus amigos", "Ficar com seus amigos"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You take silly photos and laugh until the lights come on.",
                "Se toman fotos tontas y se ríen hasta que encienden las luces.",
                "Vocês tiram fotos bobas e riem até as luzes acenderem.",
              ),
              effects: { happiness: 5, relationship: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_garage_band",
      cat: "teen",
      tag: "Life",
      icon: "emoji/1f3b8.png",
      age: [12, 17],
      weight: 3,
      cooldown: 12,
      npc: "friend",
      title: L("Garage Band", "Banda de garaje", "Banda de garagem"),
      text: L(
        "{first} wants to start a band in {his} garage. {He}'s holding a dented guitar.",
        "{first} quiere formar una banda en su garaje. Sostiene una guitarra abollada.",
        "{first} quer montar uma banda na garagem dele. Ele segura uma guitarra amassada.",
      ),
      choices: [
        {
          label: L("Join the band", "Unirte a la banda", "Entrar na banda"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "You practice all summer and play your first show for six people.",
                "Practican todo el verano y tocan su primer show para seis personas.",
                "Vocês ensaiam o verão inteiro e tocam o primeiro show para seis pessoas.",
              ),
              effects: { happiness: 7, confidence: 4, relationship: 4, smarts: 1 },
            },
            {
              weight: 0.3,
              text: L(
                "You discover you have no rhythm, but you stay for the snacks.",
                "Descubres que no tienes ritmo, pero te quedas por los bocadillos.",
                "Você descobre que não tem ritmo, mas fica pelos lanches.",
              ),
              effects: { happiness: 2, relationship: 2, confidence: -1 },
            },
          ],
        },
        {
          label: L("Let them have it", "Dejar que ellos lo hagan", "Deixar eles fazerem"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "They practice without you and you hear about the band from everyone else.",
                "Ellos practican sin ti y te enteras de la banda por todos los demás.",
                "Eles ensaiam sem você e você fica sabendo da banda pelos outros.",
              ),
              effects: { happiness: -2, relationship: -2, stress: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_sibling_fight",
      cat: "teen",
      tag: "Family",
      icon: "emoji/1f4a5.png",
      age: [11, 17],
      weight: 4,
      cooldown: 4,
      npc: "sibling",
      title: L("Sibling Fight", "Pelea entre hermanos", "Briga entre irmãos"),
      text: L(
        "Your {role}, {first}, takes your charger without asking. Again.",
        "Tu {role}, {first}, toma tu cargador sin permiso. Otra vez.",
        "Seu {role}, {first}, pega seu carregador sem pedir. De novo.",
      ),
      choices: [
        {
          label: L("Yell at them", "Gritarles", "Gritar com ele"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "You shout, they shout back, and your parents ground you both.",
                "Gritas, ellos gritan, y tus padres los castigan a ambos.",
                "Você grita, ele grita de volta, e seus pais castigam os dois.",
              ),
              effects: { happiness: -4, stress: 5, relationship: -3 },
            },
            {
              weight: 0.5,
              text: L(
                "They apologize and hand it back, grumbling.",
                "Se disculpan y te lo devuelven, refunfuñando.",
                "Ele pede desculpas e devolve, resmungando.",
              ),
              effects: { happiness: 2, confidence: 2, relationship: 1 },
            },
          ],
        },
        {
          label: L("Let it go", "Dejarlo pasar", "Deixar pra lá"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You borrow something of theirs later and call it even.",
                "Luego tomas algo suyo y lo llamas empate.",
                "Você pega algo dele depois e chama de empate.",
              ),
              effects: { happiness: 1, relationship: 3, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_caught_cheating",
      cat: "teen",
      tag: "School",
      icon: "emoji/1f4dd.png",
      age: [13, 17],
      weight: 3,
      cooldown: 12,
      npc: "teacher",
      title: L("Caught Cheating", "Atrapado copiando", "Pego copiando"),
      text: L(
        "Your teacher finds the answers written on your hand during the exam.",
        "Tu maestro encuentra las respuestas escritas en tu mano durante el examen.",
        "Seu professor encontra as respostas escritas na sua mão durante a prova.",
      ),
      choices: [
        {
          label: L("Own up to it", "Asumirlo", "Assumir"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You apologize. The teacher gives you a zero but lets you retake it.",
                "Te disculpas. El maestro te pone un cero pero te deja repetirlo.",
                "Você pede desculpas. O professor dá zero mas deixa você refazer.",
              ),
              effects: { grades: -6, trouble: 1, stress: 3, relationship: 2, setFlags: { cheating: true } },
            },
          ],
        },
        {
          label: L("Make excuses", "Poner excusas", "Dar desculpas"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The lie collapses and the school calls home. You're put on probation.",
                "La mentira se derrumba y la escuela llama a casa. Quedas en libertad condicional.",
                "A mentira desmorona e a escola liga para casa. Você fica em liberdade condicional.",
              ),
              effects: {
                grades: -8,
                trouble: 2,
                happiness: -5,
                stress: 6,
                setFlags: { cheating: true },
              },
              follow: { id: "teen_probation_followup", after: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_probation_followup",
      cat: "followup",
      tag: "School",
      icon: "emoji/1f4dd.png",
      age: [13, 18],
      weight: 1,
      cooldown: 99,
      once: true,
      npc: "principal",
      title: L("Academic Probation", "Libertad condicional académica", "Liberdade condicional acadêmica"),
      text: L(
        "The principal calls you in. Your grades and conduct are now being watched closely.",
        "El director te manda llamar. Tus notas y conducta ahora están bajo observación.",
        "O diretor chama você. Suas notas e conduta agora estão sob observação.",
      ),
      choices: [
        {
          label: L("Promise to do better", "Prometer mejorar", "Prometer melhorar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You sign the agreement. The pressure makes you study harder.",
                "Firmas el acuerdo. La presión te hace estudiar más.",
                "Você assina o acordo. A pressão faz você estudar mais.",
              ),
              effects: { grades: 6, smarts: 3, stress: 4, clearFlags: ["cheating"] },
            },
          ],
        },
        {
          label: L("Shrug it off", "Ignorarlo", "Ignorar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You don't change anything, and the trouble keeps piling up.",
                "No cambias nada, y los problemas siguen acumulándose.",
                "Você não muda nada, e os problemas continuam se acumulando.",
              ),
              effects: { grades: -4, trouble: 2, happiness: -2 },
            },
          ],
        },
      ],
    },
  );
})();
