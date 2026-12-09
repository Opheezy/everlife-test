/*! Everlife Events — cross-cutting social, school, work, money, and family moments. */
(function () {
  "use strict";
  const L = (en, es, pt) => ({ en: en, es: es, pt: pt });
  const P = (window.EVERLIFE_EVENTS = window.EVERLIFE_EVENTS || []);

  P.push(
    {
      id: "social_random_kindness",
      cat: "social",
      tag: "Social",
      icon: "emoji/1f9d1.png",
      age: [8, 90],
      weight: 5,
      cooldown: 4,
      npc: "anyone",
      title: L("A Small Kindness", "Un pequeño gesto", "Um pequeno gesto"),
      text: L(
        "{first} looks like {he}'s having the worst day and could use a hand.",
        "{first} parece estar teniendo el peor día y le vendría bien una mano.",
        "{first} parece estar tendo o pior dia e poderia usar uma mão.",
      ),
      choices: [
        {
          label: L("Help them", "Ayudarlo", "Ajudar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You carry what you can and listen. It costs nothing and changes everything.",
                "Cargas lo que puedes y escuchas. No cuesta nada y lo cambia todo.",
                "Você carrega o que pode e escuta. Não custa nada e muda tudo.",
              ),
              effects: { happiness: 5, relationship: 4, confidence: 2 },
            },
          ],
        },
        {
          label: L("Keep walking", "Seguir caminando", "Continuar andando"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You're in a hurry. Later, you can't stop thinking about it.",
                "Tienes prisa. Después, no puedes dejar de pensar en ello.",
                "Você está com pressa. Depois, não consegue parar de pensar nisso.",
              ),
              effects: { happiness: -1, stress: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "social_lost_wallet",
      cat: "social",
      tag: "Money",
      icon: "emoji/1f4b0.png",
      age: [10, 90],
      weight: 3,
      cooldown: 12,
      npc: "none",
      title: L("Found Wallet", "Cartera encontrada", "Carteira encontrada"),
      text: L(
        "You find a wallet on the sidewalk with cash and an ID inside.",
        "Encuentras una cartera en la acera con efectivo y una identificación dentro.",
        "Você encontra uma carteira na calçada com dinheiro e um documento dentro.",
      ),
      choices: [
        {
          label: L("Return it", "Devolverla", "Devolver"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The owner is overwhelmed with gratitude and insists you keep a reward.",
                "El dueño se deshace en agradecimiento e insiste en que te quedes con una recompensa.",
                "O dono fica muito grato e insiste que você fique com uma recompensa.",
              ),
              effects: { money: 100, happiness: 6, confidence: 3 },
            },
          ],
        },
        {
          label: L("Take the cash", "Tomar el efectivo", "Pegar o dinheiro"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep the money and spend the rest of the day looking over your shoulder.",
                "Te quedas con el dinero y pasas el resto del día mirando por encima del hombro.",
                "Você fica com o dinheiro e passa o resto do dia olhando por cima do ombro.",
              ),
              effects: { money: 300, happiness: -2, stress: 4 },
            },
          ],
        },
      ],
    },
    {
      id: "social_neighbor_noise",
      cat: "social",
      tag: "Life",
      icon: "emoji/1f3e0.png",
      age: [18, 90],
      weight: 3,
      cooldown: 6,
      npc: "none",
      title: L("Neighbor Noise", "Ruido del vecino", "Barulho do vizinho"),
      text: L(
        "Your neighbor's music is shaking the wall again at two in the morning.",
        "La música de tu vecino vuelve a hacer vibrar la pared a las dos de la mañana.",
        "A música do vizinho está fazendo a parede tremer de novo às duas da manhã.",
      ),
      choices: [
        {
          label: L("Knock on their door", "Tocar a su puerta", "Bater na porta"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "They apologize and turn it down. The rest of the night is blissfully quiet.",
                "Se disculpan y bajan el volumen. El resto de la noche es un silencio bendito.",
                "Eles pedem desculpas e abaixam. O resto da noite é um silêncio abençoado.",
              ),
              effects: { happiness: 3, stress: -3 },
            },
            {
              weight: 0.4,
              text: L(
                "They slam the door. The music gets louder out of spite.",
                "Cierran la puerta de golpe. La música sube por despecho.",
                "Eles batem a porta. A música aumenta por pirraça.",
              ),
              effects: { stress: 5, happiness: -2 },
            },
          ],
        },
        {
          label: L("Buy earplugs", "Comprar tapones", "Comprar protetores de ouvido"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You solve the problem for yourself and avoid a fight.",
                "Resuelves el problema para ti y evitas una pelea.",
                "Você resolve o problema para si e evita uma briga.",
              ),
              effects: { money: -20, stress: -2, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "social_old_classmate",
      cat: "social",
      tag: "Social",
      icon: "emoji/1f37f.png",
      age: [18, 60],
      weight: 3,
      cooldown: 10,
      npc: "friend",
      title: L("Old Classmate", "Viejo compañero", "Velho colega"),
      text: L(
        "You run into {first} from school. {He} looks different, but the laugh is the same.",
        "Te encuentras con {first} de la escuela. {He} se ve distinto, pero la risa es la misma.",
        "Você encontra {first} da escola. {He} está diferente, mas o riso é o mesmo.",
      ),
      choices: [
        {
          label: L("Catch up", "Ponerse al día", "Colocar a conversa em dia"),
          outcomes: [
            {
              weight: 0.75,
              text: L(
                "You talk for two hours and leave with plans to meet again.",
                "Hablan durante dos horas y salen con planes de verse otra vez.",
                "Vocês conversam por duas horas e saem com planos de se encontrar de novo.",
              ),
              effects: { happiness: 6, relationship: 5 },
            },
            {
              weight: 0.25,
              text: L(
                "It's awkward. You both discover you have nothing in common now.",
                "Es incómodo. Ambos descubren que ya no tienen nada en común.",
                "É estranho. Vocês descobrem que não têm mais nada em comum.",
              ),
              effects: { happiness: -2, relationship: -2 },
            },
          ],
        },
        {
          label: L("Say you're busy", "Decir que estás ocupado", "Dizer que está ocupado"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You exchange polite smiles and keep walking.",
                "Intercambian sonrisas corteses y siguen caminando.",
                "Vocês trocam sorrisos educados e continuam andando.",
              ),
              effects: { happiness: -1, relationship: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "social_charity",
      cat: "social",
      tag: "Money",
      icon: "emoji/1f4b8.png",
      age: [18, 90],
      weight: 3,
      cooldown: 8,
      npc: "none",
      boost: (c) => (c.money > 5000 ? 1.8 : 0.5),
      title: L("Charity Drive", "Campaña benéfica", "Campanha beneficente"),
      text: L(
        "A local charity is collecting donations for families who lost everything.",
        "Una caridad local recauda donaciones para familias que lo perdieron todo.",
        "Uma instituição local arrecada doações para famílias que perderam tudo.",
      ),
      choices: [
        {
          label: L("Donate what you can", "Donar lo que puedas", "Doar o que puder"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You give more than feels comfortable, and somehow feel richer.",
                "Das más de lo que te resulta cómodo y de algún modo te sientes más rico.",
                "Você doa mais do que se sente confortável e de algum modo se sente mais rico.",
              ),
              effects: { money: -200, happiness: 7, confidence: 3, fame: 1 },
            },
          ],
        },
        {
          label: L("Walk past", "Pasar de largo", "Passar direto"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep your money and your eyes forward.",
                "Conservas tu dinero y tu mirada al frente.",
                "Você mantém seu dinheiro e o olhar em frente.",
              ),
              effects: { happiness: -1, stress: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "social_public_speaking",
      cat: "social",
      tag: "Life",
      icon: "emoji/1f3a4.png",
      age: [12, 90],
      weight: 3,
      cooldown: 10,
      npc: "none",
      title: L("Public Speaking", "Hablar en público", "Falar em público"),
      text: L(
        "You're asked to speak in front of a room full of people. Your palms are already sweaty.",
        "Te piden hablar frente a una sala llena de gente. Ya tienes las palmas sudorosas.",
        "Pedem para você falar diante de uma sala cheia. Suas mãos já estão suando.",
      ),
      choices: [
        {
          label: L("Face the room", "Enfrentar la sala", "Encarar a sala"),
          outcomes: [
            {
              weight: 0.55,
              text: L(
                "Your voice shakes at first, then steadies. You finish to real applause.",
                "Tu voz tiembla al principio, luego se estabiliza. Terminas con aplausos de verdad.",
                "Sua voz treme no começo, depois se firma. Você termina com aplausos de verdade.",
              ),
              effects: { confidence: 8, happiness: 6, fame: 1 },
            },
            {
              weight: 0.45,
              text: L(
                "You blank halfway through and have to sit down early.",
                "Te quedas en blanco a la mitad y tienes que sentarte antes.",
                "Você dá um branco no meio e precisa sentar mais cedo.",
              ),
              effects: { confidence: -4, happiness: -4, stress: 6 },
            },
          ],
        },
        {
          label: L("Let someone else do it", "Dejar que otro lo haga", "Deixar outra pessoa fazer"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The relief is instant, and so is the small sting of regret.",
                "El alivio es instantáneo, y también el pequeño remordimiento.",
                "O alívio é instantâneo, e também a pequena pontada de arrependimento.",
              ),
              effects: { stress: -4, confidence: -2, happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "social_family_reunion",
      cat: "social",
      tag: "Family",
      icon: "emoji/1f9d1.png",
      age: [10, 90],
      weight: 3,
      cooldown: 8,
      npc: "family",
      title: L("Family Reunion", "Reunión familiar", "Reunião de família"),
      text: L(
        "{first} is organizing a family get-together. There will be food, and questions.",
        "{first} organiza una reunión familiar. Habrá comida, y preguntas.",
        "{first} está organizando um encontro de família. Vai ter comida, e perguntas.",
      ),
      choices: [
        {
          label: L("Show up", "Ir", "Comparecer"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "The food is great, the questions are invasive, and you're glad you went.",
                "La comida es genial, las preguntas son invasivas, y te alegras de haber ido.",
                "A comida é ótima, as perguntas são invasivas, e você fica feliz por ter ido.",
              ),
              effects: { happiness: 6, relationship: 4, health: 1 },
            },
            {
              weight: 0.3,
              text: L(
                "An old argument resurfaces and the room goes cold.",
                "Una vieja discusión resurge y el ambiente se enfría.",
                "Uma velha discussão volta e o clima esfria.",
              ),
              effects: { happiness: -4, stress: 5, relationship: -3 },
            },
          ],
        },
        {
          label: L("Send your regrets", "Enviar tus excusas", "Enviar suas desculpas"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You spend the day alone and hear about it for months.",
                "Pasas el día solo y escuchas sobre eso durante meses.",
                "Você passa o dia sozinho e ouve sobre isso por meses.",
              ),
              effects: { happiness: -2, relationship: -3 },
            },
          ],
        },
      ],
    },
    {
      id: "social_rumor",
      cat: "social",
      tag: "Social",
      icon: "emoji/1f4f1.png",
      age: [12, 40],
      weight: 3,
      cooldown: 6,
      npc: "classmate",
      title: L("Rumor Mill", "Rumor", "Boato"),
      text: L(
        "{first} is spreading a story about you that isn't true.",
        "{first} está difundiendo una historia sobre ti que no es cierta.",
        "{first} está espalhando uma história sobre você que não é verdade.",
      ),
      choices: [
        {
          label: L("Confront {him}", "Confrontar a {him}", "Confrontar {him}"),
          outcomes: [
            {
              weight: 0.55,
              text: L(
                "You call it out publicly and the rumor dies down.",
                "Lo dices en público y el rumor se apaga.",
                "Você fala em público e o boato morre.",
              ),
              effects: { confidence: 5, happiness: 3, relationship: -3 },
            },
            {
              weight: 0.45,
              text: L(
                "It turns into a shouting match and everyone picks a side.",
                "Se convierte en una discusión a gritos y todos toman partido.",
                "Vira uma Discussão aos gritos e todos tomam partido.",
              ),
              effects: { stress: 6, happiness: -4, relationship: -6, popularity: -3 },
            },
          ],
        },
        {
          label: L("Ignore it", "Ignorarlo", "Ignorar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You refuse to feed it. It fades faster than you expected.",
                "Te niegas a alimentarlo. Se desvanece más rápido de lo que esperabas.",
                "Você se recusa a alimentar. Some mais rápido do que esperava.",
              ),
              effects: { stress: 2, confidence: 2, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "social_networking",
      cat: "social",
      tag: "Work",
      icon: "emoji/1f4bc.png",
      age: [22, 60],
      weight: 3,
      cooldown: 8,
      npc: "coworker",
      title: L("Networking Event", "Evento de contactos", "Evento de networking"),
      text: L(
        "There's an industry mixer tonight. {first} says the right introduction could change your career.",
        "Hay un evento del sector esta noche. {first} dice que la presentación correcta podría cambiar tu carrera.",
        "Tem um encontro do setor hoje à noite. {first} diz que a apresentação certa pode mudar sua carreira.",
      ),
      choices: [
        {
          label: L("Work the room", "Trabajar la sala", "Trabalhar a sala"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You collect three business cards and one real opportunity.",
                "Reúnes tres tarjetas de presentación y una oportunidad real.",
                "Você junta três cartões de visita e uma oportunidade real.",
              ),
              effects: { perf: 4, confidence: 4, relationship: 3, setFlags: { networked: true } },
            },
            {
              weight: 0.4,
              text: L(
                "You mostly stand by the snacks and leave before dessert.",
                "Casi todo el tiempo te quedas junto a los bocadillos y te vas antes del postre.",
                "Você fica quase todo o tempo perto dos salgados e vai embora antes da sobremesa.",
              ),
              effects: { stress: 3, confidence: -1 },
            },
          ],
        },
        {
          label: L("Skip it", "Saltártelo", "Pular"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You go home early and catch up on sleep instead.",
                "Te vas a casa temprano y recuperas sueño.",
                "Você vai para casa cedo e recupera o sono.",
              ),
              effects: { stress: -3, health: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "social_rescue_pet",
      cat: "social",
      tag: "Life",
      icon: "emoji/1f9d1.png",
      age: [10, 90],
      weight: 3,
      cooldown: 12,
      npc: "none",
      title: L("Rescue Animal", "Animal rescatado", "Animal resgatado"),
      text: L(
        "You find an injured animal by the road and it looks at you like it knows you.",
        "Encuentras un animal herido junto a la carretera y te mira como si te conociera.",
        "Você encontra um animal ferido na estrada e ele olha para você como se o conhecesse.",
      ),
      choices: [
        {
          label: L("Take it in", "Llevarlo a casa", "Levar para casa"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The vet bill stings, but the animal heals and doesn't leave your side.",
                "La factura del veterinario duele, pero el animal se recupera y no se aparta de tu lado.",
                "A conta do veterinário dói, mas o animal se recupera e não sai do seu lado.",
              ),
              effects: { money: -300, happiness: 9, health: 2, stress: -2 },
            },
          ],
        },
        {
          label: L("Call for help", "Llamar a alguien", "Chamar ajuda"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "A rescue team takes over, and you drive home a little lighter.",
                "Un equipo de rescate se hace cargo, y vuelves a casa un poco más ligero.",
                "Uma equipe de resgate assume, e você volta para casa um pouco mais leve.",
              ),
              effects: { happiness: 4, confidence: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "social_mentor_offer",
      cat: "social",
      tag: "School",
      icon: "emoji/1f393.png",
      age: [16, 30],
      weight: 3,
      cooldown: 12,
      npc: "teacher",
      title: L("A Teacher Believes in You", "Un maestro cree en ti", "Um professor acredita em você"),
      text: L(
        "{first} pulls you aside and says you have more potential than you're using.",
        "{first} te lleva aparte y dice que tienes más potencial del que usas.",
        "{first} chama você de lado e diz que você tem mais potencial do que usa.",
      ),
      choices: [
        {
          label: L("Take the challenge", "Aceptar el desafío", "Aceitar o desafio"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You start showing up differently, and the results follow.",
                "Empiezas a presentarte de otra forma, y los resultados llegan.",
                "Você começa a se apresentar diferente, e os resultados vêm.",
              ),
              effects: { smarts: 6, grades: 5, confidence: 4, relationship: 3, setFlags: { mentored: true } },
            },
          ],
        },
        {
          label: L("Shrug it off", "Restarle importancia", "Dar de ombros"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You nod politely and go back to exactly what you were doing.",
                "Asientes con cortesía y vuelves exactamente a lo que estabas haciendo.",
                "Você assente educadamente e volta exatamente ao que estava fazendo.",
              ),
              effects: { happiness: 1, relationship: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "social_bucket_list",
      cat: "social",
      tag: "Life",
      icon: "emoji/1f697.png",
      age: [25, 80],
      weight: 3,
      cooldown: 15,
      npc: "none",
      title: L("Bucket List", "Lista de deseos", "Lista de desejos"),
      text: L(
        "You find an old list of things you swore you'd do before it was too late.",
        "Encuentras una vieja lista de cosas que juraste hacer antes de que fuera tarde.",
        "Você encontra uma velha lista de coisas que jurou fazer antes que fosse tarde.",
      ),
      choices: [
        {
          label: L("Do the first one", "Hacer la primera", "Fazer a primeira"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "It's smaller than you imagined, and better. You cross it off.",
                "Es más pequeño de lo que imaginabas, y mejor. Lo tachas.",
                "É menor do que você imaginava, e melhor. Você risca.",
              ),
              effects: { happiness: 7, confidence: 4, money: -200 },
            },
          ],
        },
        {
          label: L("Put the list away", "Guardar la lista", "Guardar a lista"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You fold it back into the drawer, promising 'someday'.",
                "La doblas de nuevo en el cajón, prometiendo 'algún día'.",
                "Você dobra de volta na gaveta, prometendo 'algum dia'.",
              ),
              effects: { happiness: -2, stress: 2 },
            },
          ],
        },
      ],
    },
  );
})();
