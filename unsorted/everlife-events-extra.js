/*! Everlife Events — extra batch: childhood, teen, young adult, adult, middle, senior. window.EVERLIFE_EVENTS */
(function () {
  "use strict";
  const L = (en, es, pt) => ({ en: en, es: es, pt: pt });
  const P = (window.EVERLIFE_EVENTS = window.EVERLIFE_EVENTS || []);

  P.push(
    {
      id: "child_lost_toy",
      cat: "child",
      tag: "Family",
      icon: "emoji/1f9f8.png",
      age: [2, 7],
      weight: 3,
      cooldown: 6,
      npc: "parent",
      title: L("The Missing Toy", "El juguete perdido", "O brinquedo perdido"),
      text: L(
        "Your favorite toy is gone and the whole house is being turned upside down.",
        "Tu juguete favorito desapareció y toda la casa se está poniendo patas arriba.",
        "Seu brinquedo favorito sumiu e a casa inteira está sendo revirada.",
      ),
      choices: [
        {
          label: L("Tear the house apart", "Registrar toda la casa", "Vasculhar a casa inteira"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You find it under the sofa, dusty but safe. {first} cheers.",
                "Lo encuentras debajo del sofá, polvoriento pero a salvo. {first} celebra.",
                "Você o encontra embaixo do sofá, empoeirado mas seguro. {first} comemora.",
              ),
              effects: { happiness: 4, stress: -2, relationship: 3 },
            },
          ],
        },
        {
          label: L("Blame the dog", "Culpar al perro", "Culpar o cachorro"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The dog slinks away and you feel a pang of guilt.",
                "El perro se escabulle y sientes un pinchazo de culpa.",
                "O cachorro se encolhe e você sente um aperto de culpa.",
              ),
              effects: { happiness: -2, stress: 2, setFlags: { blamedDog: true } },
            },
          ],
        },
      ],
    },
    {
      id: "child_kindergarten_friend",
      cat: "child",
      tag: "Social",
      icon: "emoji/1f476.png",
      age: [3, 6],
      weight: 3,
      cooldown: 10,
      npc: "anyone",
      title: L("The New Kid", "El niño nuevo", "O garoto novo"),
      text: L(
        "{first} is sitting alone with a box of crayons and no one to share them with.",
        "{first} está sentado solo con una caja de crayones y nadie con quien compartirlos.",
        "{first} está sentado sozinho com uma caixa de giz de cera e ninguém para dividir.",
      ),
      choices: [
        {
          label: L("Sit down and share", "Sentarte a compartir", "Sentar e compartilhar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "{first} beams and hands you the green crayon.",
                "{first} sonríe de oreja a oreja y te da el crayón verde.",
                "{first} abre um sorriso e te entrega o giz verde.",
              ),
              effects: { friend: 55, happiness: 4, popularity: 3 },
            },
          ],
        },
        {
          label: L("Play somewhere else", "Jugar en otro lado", "Brincar em outro lugar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "{first} keeps coloring alone, and you feel a little smaller.",
                "{first} sigue coloreando solo, y te sientes un poco más pequeño.",
                "{first} continua colorindo sozinho, e você se sente um pouco menor.",
              ),
              effects: { happiness: -1, confidence: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "child_rainy_day",
      cat: "child",
      tag: "Life",
      icon: "emoji/1f3e0.png",
      age: [4, 9],
      weight: 3,
      cooldown: 5,
      npc: "family",
      title: L("Rainy Day", "Día de lluvia", "Dia de chuva"),
      text: L(
        "The rain will not stop, and the house feels smaller by the hour.",
        "La lluvia no para, y la casa se siente más pequeña con cada hora.",
        "A chuva não para, e a casa parece menor a cada hora.",
      ),
      choices: [
        {
          label: L("Build a blanket fort", "Construir un fuerte de mantas", "Construir um forte de cobertas"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The living room becomes a kingdom for an afternoon.",
                "La sala se convierte en un reino por una tarde.",
                "A sala vira um reino por uma tarde.",
              ),
              effects: { happiness: 5, relationship: 2 },
            },
          ],
        },
        {
          label: L("Read comics all day", "Leer cómics todo el día", "Ler quadrinhos o dia todo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You get through the whole stack and your imagination wanders.",
                "Terminas toda la pila y tu imaginación se va de paseo.",
                "Você termina a pilha inteira e sua imaginação viaja.",
              ),
              effects: { happiness: 3, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "child_pet_wish",
      cat: "child",
      tag: "Family",
      icon: "emoji/1f436.png",
      age: [5, 10],
      weight: 2,
      cooldown: 20,
      npc: "parent",
      title: L("A Pet, Please", "Una mascota, por favor", "Um bicho de estimação, por favor"),
      text: L(
        "You have prepared a very serious speech about why the family needs a dog.",
        "Preparaste un discurso muy serio sobre por qué la familia necesita un perro.",
        "Você preparou um discurso muito sério sobre por que a família precisa de um cachorro.",
      ),
      choices: [
        {
          label: L("Give the speech", "Dar el discurso", "Fazer o discurso"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "A scruffy rescue comes home and immediately claims your bed.",
                "Un rescatado desaliñado llega a casa y de inmediato reclama tu cama.",
                "Um resgatado desalinhado chega em casa e logo toma sua cama.",
              ),
              effects: { happiness: 7, relationship: 2, money: -60 },
            },
            {
              weight: 0.4,
              text: L(
                "{first} says the answer is no, for now.",
                "{first} dice que la respuesta es no, por ahora.",
                "{first} diz que a resposta é não, por enquanto.",
              ),
              effects: { happiness: -2, stress: 1 },
            },
          ],
        },
        {
          label: L("Drop it", "Dejarlo pasar", "Deixar pra lá"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep the wish to yourself and pet every dog on the block.",
                "Te guardas el deseo y acaricias a cada perro del barrio.",
                "Você guarda o desejo e acaricia cada cachorro da rua.",
              ),
              effects: { happiness: -1, confidence: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "child_broken_arm",
      cat: "child",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [5, 10],
      weight: 2,
      cooldown: 30,
      npc: "mother",
      title: L("The Cast", "O gesso", "O gesso"),
      text: L(
        "You fall off the monkey bars and your arm bends the wrong way.",
        "Te caes de los pasamanos y tu brazo se dobla hacia el lado equivocado.",
        "Você cai das barras e seu braço dobra para o lado errado.",
      ),
      choices: [
        {
          label: L("Stay brave at the hospital", "Ser valiente en el hospital", "Ser corajoso no hospital"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The cast gets signed by everyone in class.",
                "Todos en clase firman el gesso.",
                "Todo mundo da turma assina o gesso.",
              ),
              effects: { health: -6, happiness: 2, popularity: 3 },
            },
          ],
        },
        {
          label: L("Milk the sympathy", "Aprovechar la lástima", "Aproveitar a pena"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You get ice cream and extra screen time for a week.",
                "Consigues helado y tiempo extra de pantalla por una semana.",
                "Você ganha sorvete e tempo extra de tela por uma semana.",
              ),
              effects: { health: -6, happiness: 4, smarts: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "child_talent_show",
      cat: "child",
      tag: "School",
      icon: "emoji/1f3a4.png",
      age: [6, 10],
      weight: 3,
      cooldown: 8,
      npc: "teacher",
      title: L("Talent Show", "Show de talentos", "Show de talentos"),
      text: L(
        "The school talent show is next week and the sign-up sheet is blank.",
        "El show de talentos de la escuela es la próxima semana y la hoja de inscripción está vacía.",
        "O show de talentos da escola é semana que vem e a lista de inscrição está vazia.",
      ),
      choices: [
        {
          label: L("Sign up and sing", "Inscribirte y cantar", "Se inscrever e cantar"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You hit the high note and the gym erupts.",
                "Aciertas la nota alta y el gimnasio estalla.",
                "Você acerta a nota aguda e o ginásio explode.",
              ),
              effects: { popularity: 5, confidence: 5, happiness: 4 },
            },
            {
              weight: 0.4,
              text: L(
                "Your voice cracks, but the applause is kind.",
                "Tu voz se quiebra, pero el aplauso es amable.",
                "Sua voz falha, mas os aplausos são gentis.",
              ),
              effects: { popularity: 2, confidence: -2, stress: 2 },
            },
          ],
        },
        {
          label: L("Work backstage", "Trabajar tras bambalinas", "Trabalhar nos bastidores"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The show runs smoothly and the teacher thanks you by name.",
                "El show sale perfecto y el maestro te agradece por tu nombre.",
                "O show corre bem e o professor agradece pelo seu nome.",
              ),
              effects: { smarts: 2, happiness: 2, popularity: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "child_secret_spot",
      cat: "child",
      tag: "Life",
      icon: "emoji/1f3e0.png",
      age: [6, 10],
      weight: 2,
      cooldown: 10,
      npc: "sibling",
      title: L("The Secret Spot", "El escondite secreto", "O esconderijo secreto"),
      text: L(
        "You find a crawlspace nobody in the house seems to know about.",
        "Encuentras un hueco bajo la casa que nadie parece conocer.",
        "Você encontra um vão que ninguém na casa parece conhecer.",
      ),
      choices: [
        {
          label: L("Share it with your sibling", "Compartirlo con tu hermano", "Compartilhar com seu irmão"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "It becomes your shared headquarters, complete with snacks.",
                "Se convierte en su cuartel general compartido, con bocadillos incluidos.",
                "Vira o quartel-general de vocês dois, com lanches inclusos.",
              ),
              effects: { relationship: 5, happiness: 4 },
            },
          ],
        },
        {
          label: L("Keep it secret", "Mantenerlo en secreto", "Manter em segredo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You visit it alone whenever the house gets loud.",
                "Lo visitas a solas cuando la casa se pone ruidosa.",
                "Você visita sozinho sempre que a casa fica barulhenta.",
              ),
              effects: { happiness: 3, stress: -2, setFlags: { secretSpot: true } },
            },
          ],
        },
      ],
    },
    {
      id: "child_older_bully",
      cat: "child",
      tag: "School",
      icon: "emoji/1f476.png",
      age: [7, 10],
      weight: 3,
      cooldown: 6,
      npc: "classmate",
      title: L("The Bigger Kid", "El niño más grande", "O garoto maior"),
      text: L(
        "An older kid keeps knocking your books out of your hands.",
        "Un niño mayor no deja de tirarte los libros de las manos.",
        "Um garoto mais velho vive derrubando seus livros das mãos.",
      ),
      choices: [
        {
          label: L("Tell a teacher", "Contárselo a un maestro", "Contar a um professor"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The older kid backs off, glaring from across the hall.",
                "El niño mayor se aleja, mirándote desde el otro lado del pasillo.",
                "O garoto mais velho recua, encarando do outro lado do corredor.",
              ),
              effects: { happiness: 2, stress: -2, confidence: 1, popularity: 1 },
            },
          ],
        },
        {
          label: L("Fight back", "Defenderte", "Revide"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You get a bruise and a warning from the principal.",
                "Te llevas un moretón y una advertencia del director.",
                "Você fica com um roxo e um aviso do diretor.",
              ),
              effects: { health: -4, trouble: 1, confidence: 2, stress: 3 },
            },
          ],
        },
        {
          label: L("Avoid that hallway", "Evitar ese pasillo", "Evitar aquele corredor"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You learn the long way around the school.",
                "Aprendes el camino largo para rodear la escuela.",
                "Você aprende o caminho longo ao redor da escola.",
              ),
              effects: { stress: 2, happiness: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_sports_injury",
      cat: "teen",
      tag: "Life",
      icon: "emoji/1f3c8.png",
      age: [13, 17],
      weight: 3,
      cooldown: 10,
      npc: "classmate",
      title: L("Tweak or Tear", "Molestia o desgarro", "Incômodo ou lesão"),
      text: L(
        "Your knee gives a strange pop during practice and the coach looks worried.",
        "Tu rodilla hace un crujido extraño durante el entrenamiento y el entrenador se ve preocupado.",
        "Seu joelho estala durante o treino e o técnico parece preocupado.",
      ),
      choices: [
        {
          label: L("Play through it", "Jugar con dolor", "Jogar mesmo assim"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You finish the game, but your knee swells like a balloon.",
                "Terminas el partido, pero tu rodilla se hincha como un globo.",
                "Você termina o jogo, mas seu joelho incha como um balão.",
              ),
              effects: { health: -8, popularity: 4, happiness: 3, confidence: 2 },
            },
          ],
        },
        {
          label: L("Sit this one out", "Quedarte fuera esta vez", "Ficar de fora dessa"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The bench is cold, but your body thanks you.",
                "La banca está fría, pero tu cuerpo te lo agradece.",
                "O banco é frio, mas seu corpo agradece.",
              ),
              effects: { health: 3, happiness: -3, popularity: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_volunteer_day",
      cat: "teen",
      tag: "Social",
      icon: "emoji/1f4e6.png",
      age: [14, 17],
      weight: 3,
      cooldown: 8,
      npc: "anyone",
      title: L("Cleanup Day", "Día de limpieza", "Dia de limpeza"),
      text: L(
        "{first} is organizing a park cleanup and needs volunteers.",
        "{first} organiza una limpieza del parque y necesita voluntarios.",
        "{first} está organizando uma limpeza do parque e precisa de voluntários.",
      ),
      choices: [
        {
          label: L("Join the crew", "Unirte al equipo", "Entrar na equipe"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Your team clears a whole park and someone orders pizza.",
                "Tu equipo limpia todo un parque y alguien pide pizza.",
                "Sua equipe limpa um parque inteiro e alguém pede pizza.",
              ),
              effects: { happiness: 4, confidence: 3, stress: -2, friend: 50 },
            },
          ],
        },
        {
          label: L("Sleep in", "Dormir hasta tarde", "Dormir até tarde"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You wake at noon to photos of everyone covered in mud.",
                "Despiertas al mediodía con fotos de todos cubiertos de lodo.",
                "Você acorda ao meio-dia com fotos de todos cobertos de lama.",
              ),
              effects: { happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_online_friend",
      cat: "teen",
      tag: "Social",
      icon: "emoji/1f4f1.png",
      age: [13, 17],
      weight: 3,
      cooldown: 10,
      npc: "anyone",
      title: L("Offline", "Fuera de línea", "Fora da linha"),
      text: L(
        "An online friend wants to meet in person for the first time.",
        "Un amigo en línea quiere conocerte en persona por primera vez.",
        "Um amigo online quer conhecer você pessoalmente pela primeira vez.",
      ),
      choices: [
        {
          label: L("Meet in a public place", "Quedar en un lugar público", "Encontrar em um lugar público"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You have a great afternoon and a new friend.",
                "Pasas una tarde genial y ganas un amigo nuevo.",
                "Você passa uma tarde ótima e ganha um novo amigo.",
              ),
              effects: { friend: 55, happiness: 5, popularity: 2 },
            },
            {
              weight: 0.4,
              text: L(
                "The person who shows up is not who they claimed to be.",
                "La persona que aparece no es quien decía ser.",
                "A pessoa que aparece não é quem dizia ser.",
              ),
              effects: { stress: 5, happiness: -4, confidence: -2 },
            },
          ],
        },
        {
          label: L("Keep it online", "Mantenerlo en línea", "Manter online"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Late-night chats stay safely behind a screen.",
                "Las charlas nocturnas se quedan a salvo tras una pantalla.",
                "As conversas da madrugada ficam em segurança atrás de uma tela.",
              ),
              effects: { happiness: 2, setFlags: { onlineFriend: true } },
            },
          ],
        },
        {
          label: L("Block and move on", "Bloquear y seguir", "Bloquear e seguir"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You feel relieved and a little lonely.",
                "Te sientes aliviado y un poco solo.",
                "Você se sente aliviado e um pouco sozinho.",
              ),
              effects: { happiness: -1, stress: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_concert_night",
      cat: "teen",
      tag: "Social",
      icon: "emoji/1f3a4.png",
      age: [14, 17],
      weight: 3,
      cooldown: 8,
      npc: "anyone",
      title: L("Concert Night", "Noche de concierto", "Noite de show"),
      text: L(
        "{first} got two tickets to a show everyone is talking about.",
        "{first} consiguió dos entradas para un show del que todos hablan.",
        "{first} conseguiu dois ingressos para um show que todo mundo comenta.",
      ),
      choices: [
        {
          label: L("Buy the ticket", "Comprar la entrada", "Comprar o ingresso"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The bass shakes your ribs and you lose your voice by the encore.",
                "El bajo te sacude las costillas y pierdes la voz antes del bis.",
                "O baixo treme suas costelas e você perde a voz antes do bis.",
              ),
              effects: { happiness: 7, money: -120, popularity: 3, stress: -3 },
            },
          ],
        },
        {
          label: L("Skip it", "Saltártelo", "Pular"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You save the cash and watch grainy clips online.",
                "Ahorras el dinero y ves clips borrosos en línea.",
                "Você economiza e assiste a clipes granulados online.",
              ),
              effects: { happiness: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_allowance_talk",
      cat: "teen",
      tag: "Money",
      icon: "emoji/1f4b5.png",
      age: [13, 17],
      weight: 3,
      cooldown: 8,
      npc: "parent",
      title: L("Allowance Negotiation", "Negociación de mesada", "Negociação da mesada"),
      text: L(
        "Your allowance has not changed since you were ten, and you have notes.",
        "Tu mesada no cambia desde los diez años, y traes notas.",
        "Sua mesada não muda desde os dez anos, e você trouxe anotações.",
      ),
      choices: [
        {
          label: L("Make your case", "Presentar tu caso", "Apresentar seu caso"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "You get a small raise and a longer chore list.",
                "Consigues un pequeño aumento y una lista de tareas más larga.",
                "Você ganha um pequeno aumento e uma lista maior de tarefas.",
              ),
              effects: { money: 40, relationship: 3, happiness: 2 },
            },
            {
              weight: 0.3,
              text: L(
                "The answer is no, and the lecture is long.",
                "La respuesta es no, y la charla es larga.",
                "A resposta é não, e o sermão é longo.",
              ),
              effects: { happiness: -3, stress: 3 },
            },
          ],
        },
        {
          label: L("Earn it yourself", "Ganártelo tú mismo", "Ganhar por conta própria"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You start doing odd jobs around the block.",
                "Empiezas a hacer trabajitos por el barrio.",
                "Você começa a fazer bicos pelo bairro.",
              ),
              effects: { money: 35, confidence: 3, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_heartbreak",
      cat: "teen",
      tag: "Love",
      icon: "emoji/1f494.png",
      age: [14, 17],
      weight: 3,
      cooldown: 10,
      npc: "lover",
      title: L("First Heartbreak", "Primer desamor", "Primeira decepção"),
      text: L(
        "{first} says the words you were dreading.",
        "{first} dice las palabras que temías.",
        "{first} diz as palavras que você temia.",
      ),
      choices: [
        {
          label: L("Lean on friends", "Apoyarte en tus amigos", "Contar com os amigos"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Your friends show up with snacks and terrible movies.",
                "Tus amigos llegan con bocadillos y películas malísimas.",
                "Seus amigos aparecem com lanches e filmes horríveis.",
              ),
              effects: { happiness: 2, stress: -3, friend: 50 },
            },
          ],
        },
        {
          label: L("Shut everyone out", "Cerrarte a todos", "Se fechar para todos"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The silence gets loud and the room feels too big.",
                "El silencio se vuelve ensordecedor y la habitación se siente enorme.",
                "O silêncio fica ensurdecedor e o quarto parece grande demais.",
              ),
              effects: { happiness: -5, stress: 4, confidence: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_shop_class",
      cat: "teen",
      tag: "School",
      icon: "emoji/1f527.png",
      age: [15, 17],
      weight: 2,
      cooldown: 20,
      npc: "teacher",
      title: L("Shop Class", "Taller escolar", "Aula de oficina"),
      text: L(
        "The sign-up sheet for shop class has one empty line left.",
        "La hoja de inscripción del taller tiene un renglón vacío.",
        "A lista da aula de oficina tem uma linha vazia sobrando.",
      ),
      choices: [
        {
          label: L("Take the class", "Tomar la clase", "Fazer a aula"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You build a wobbly shelf that actually holds.",
                "Construyes un estante tambaleante que de verdad aguanta.",
                "Você constrói uma prateleira torta que aguenta de verdade.",
              ),
              effects: { smarts: 3, confidence: 2, happiness: 2 },
            },
          ],
        },
        {
          label: L("Pick an easy elective", "Elegir una optativa fácil", "Escolher uma eletiva fácil"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You coast through a semester of movies and naps.",
                "Pasas un semestre de películas y siestas sin esfuerzo.",
                "Você passa um semestre de filmes e cochilos sem esforço.",
              ),
              effects: { smarts: -1, happiness: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_road_trip",
      cat: "teen",
      tag: "Social",
      icon: "emoji/1f697.png",
      age: [16, 17],
      weight: 3,
      cooldown: 10,
      npc: "friend",
      title: L("Road Trip", "Viaje por carretera", "Viagem de carro"),
      text: L(
        "{first} has a car, a full tank, and a terrible plan for the weekend.",
        "{first} tiene un coche, el tanque lleno y un plan terrible para el fin de semana.",
        "{first} tem um carro, o tanque cheio e um plano terrível para o fim de semana.",
      ),
      choices: [
        {
          label: L("Go with it", "Ir con la idea", "Embarcar na ideia"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "A flat tire and a sunset you will never forget.",
                "Un neumático pinchado y un atardecer que nunca olvidarás.",
                "Um pneu furado e um pôr do sol que você nunca vai esquecer.",
              ),
              effects: { happiness: 7, stress: 2, friend: 55, money: -80 },
            },
            {
              weight: 0.3,
              text: L(
                "The car dies and you all pitch in for a tow.",
                "El coche se avería y todos cooperan para la grúa.",
                "O carro quebra e todos dividem o guincho.",
              ),
              effects: { happiness: 2, stress: 4, money: -150 },
            },
          ],
        },
        {
          label: L("Stay home", "Quedarte en casa", "Ficar em casa"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You watch their stories from your couch.",
                "Ves sus historias desde tu sofá.",
                "Você vê os stories deles do seu sofá.",
              ),
              effects: { happiness: -3 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_secret_kept",
      cat: "teen",
      tag: "Social",
      icon: "emoji/1f512.png",
      age: [13, 17],
      weight: 3,
      cooldown: 8,
      npc: "bestfriend",
      title: L("The Secret", "El secreto", "O segredo"),
      text: L(
        "{first} tells you something in a whisper and makes you promise.",
        "{first} te cuenta algo en un susurro y te hace prometer.",
        "{first} te conta algo sussurrando e faz você prometer.",
      ),
      choices: [
        {
          label: L("Keep it", "Guardarlo", "Guardar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You carry it carefully and {first} trusts you more.",
                "Lo llevas con cuidado y {first} confía más en ti.",
                "Você carrega com cuidado e {first} confia mais em você.",
              ),
              effects: { relationship: 5, confidence: 2 },
            },
          ],
        },
        {
          label: L("Tell someone", "Contárselo a alguien", "Contar para alguém"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The secret spreads and the friendship cracks.",
                "El secreto se esparce y la amistad se agrieta.",
                "O segredo se espalha e a amizade racha.",
              ),
              effects: { relationship: -6, stress: 4, happiness: -3 },
            },
          ],
        },
      ],
    },
    {
      id: "young_tattoo",
      cat: "young",
      tag: "Life",
      icon: "emoji/1f3a8.png",
      age: [18, 25],
      weight: 2,
      cooldown: 25,
      npc: "none",
      title: L("Ink", "Tinta", "Tinta"),
      text: L(
        "The tattoo parlor has a flash sale and your impulse control is thin.",
        "El estudio de tatuajes tiene una oferta y tu autocontrol está débil.",
        "O estúdio de tatuagem está com promoção e seu autocontrole está fraco.",
      ),
      choices: [
        {
          label: L("Get the design", "Hacerte el diseño", "Fazer o desenho"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "It stings, and you love it.",
                "Escuece, y te encanta.",
                "Arde, e você ama.",
              ),
              effects: { happiness: 5, confidence: 4, money: -90 },
            },
          ],
        },
        {
          label: L("Design it first", "Diseñarlo primero", "Desenhar primeiro"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You spend weeks perfecting the sketch.",
                "Pasas semanas perfeccionando el boceto.",
                "Você passa semanas aperfeiçoando o esboço.",
              ),
              effects: { confidence: 2, smarts: 1, happiness: 2 },
            },
          ],
        },
        {
          label: L("Walk away", "Irte sin nada", "Ir embora"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You decide ink can wait.",
                "Decides que la tinta puede esperar.",
                "Você decide que tinta pode esperar.",
              ),
              effects: { happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "young_startup_bet",
      cat: "young",
      tag: "Money",
      icon: "emoji/1f4bb.png",
      age: [21, 25],
      weight: 2,
      cooldown: 20,
      npc: "friend",
      title: L("The Pitch", "La propuesta", "O pitch"),
      text: L(
        "{first} wants you to invest in a startup that will definitely change everything.",
        "{first} quiere que inviertas en una startup que sin duda lo cambiará todo.",
        "{first} quer que você invista numa startup que com certeza vai mudar tudo.",
      ),
      choices: [
        {
          label: L("Invest savings", "Invertir tus ahorros", "Investir suas economias"),
          outcomes: [
            {
              weight: 0.35,
              text: L(
                "The startup takes off and pays you back.",
                "La startup despega y te devuelve el dinero.",
                "A startup decola e devolve seu dinheiro.",
              ),
              effects: { money: 900, happiness: 5, confidence: 4 },
            },
            {
              weight: 0.65,
              text: L(
                "It folds within a year and the founder stops replying.",
                "Cierra en un año y el fundador deja de responder.",
                "Ela fecha em um ano e o fundador para de responder.",
              ),
              effects: { money: -500, happiness: -5, stress: 4 },
            },
          ],
        },
        {
          label: L("Pass", "Pasar", "Passar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep your savings and your skepticism.",
                "Conservas tus ahorros y tu escepticismo.",
                "Você mantém suas economias e seu ceticismo.",
              ),
              effects: { smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "young_band_tour",
      cat: "young",
      tag: "Life",
      icon: "emoji/1f3b9.png",
      age: [18, 25],
      weight: 2,
      cooldown: 25,
      npc: "none",
      title: L("The Van Tour", "Gira en furgoneta", "Turnê na van"),
      text: L(
        "Your band gets offered a month of small shows across three states.",
        "Tu banda recibe una oferta de un mes de shows pequeños por tres estados.",
        "Sua banda recebe uma oferta de um mês de shows pequenos em três estados.",
      ),
      choices: [
        {
          label: L("Hit the road", "Salir a la carretera", "Cair na estrada"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "Small crowds, big memories, an empty wallet.",
                "Público pequeño, recuerdos enormes, cartera vacía.",
                "Público pequeno, memórias enormes, carteira vazia.",
              ),
              effects: { happiness: 6, fame: 3, money: -200, stress: 2 },
            },
            {
              weight: 0.5,
              text: L(
                "The van breaks down and the tour ends early.",
                "La furgoneta se avería y la gira termina antes.",
                "A van quebra e a turnê termina cedo.",
              ),
              effects: { happiness: -3, stress: 4, money: -300 },
            },
          ],
        },
        {
          label: L("Stay local", "Quedarte local", "Ficar local"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep playing weekend shows with the same six fans.",
                "Sigues tocando los fines de semana para los mismos seis fans.",
                "Você continua tocando nos fins de semana para os mesmos seis fãs.",
              ),
              effects: { happiness: 2, fame: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "young_car_trouble",
      cat: "young",
      tag: "Money",
      icon: "emoji/1f697.png",
      age: [18, 25],
      weight: 4,
      cooldown: 8,
      npc: "none",
      title: L("Check Engine", "Revisar el motor", "Revisar o motor"),
      text: L(
        "A new light appears on the dashboard and it is an angry orange.",
        "Una nueva luz aparece en el tablero y es de un naranja furioso.",
        "Uma nova luz aparece no painel e é de um laranja furioso.",
      ),
      choices: [
        {
          label: L("Pay for the repair", "Pagar la reparación", "Pagar o conserto"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The mechanic fixes it and your wallet aches.",
                "El mecánico lo arregla y tu cartera se queja.",
                "O mecânico conserta e sua carteira reclama.",
              ),
              effects: { money: -350, stress: -1 },
            },
          ],
        },
        {
          label: L("Patch it yourself", "Arreglarlo tú mismo", "Consertar sozinho"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "It holds, barely, and you feel like a genius.",
                "Aguanta, apenas, y te sientes un genio.",
                "Aguenta, mal, e você se sente um gênio.",
              ),
              effects: { money: -60, smarts: 2, confidence: 2 },
            },
            {
              weight: 0.5,
              text: L(
                "It dies again on the highway.",
                "Se avería otra vez en la carretera.",
                "Quebra de novo na rodovia.",
              ),
              effects: { money: -120, stress: 5, health: -2 },
            },
          ],
        },
        {
          label: L("Take the bus", "Tomar el autobús", "Pegar o ônibus"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You learn every route in town.",
                "Aprendes todas las rutas de la ciudad.",
                "Você aprende todas as linhas da cidade.",
              ),
              effects: { money: -20, happiness: -2, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "young_dating_app",
      cat: "young",
      tag: "Love",
      icon: "emoji/1f4f1.png",
      age: [18, 25],
      weight: 4,
      cooldown: 6,
      npc: "none",
      title: L("Swipe Right", "Deslizar a la derecha", "Deslizar para a direita"),
      text: L(
        "You match with someone whose profile actually makes you laugh.",
        "Haces match con alguien cuyo perfil de verdad te hace reír.",
        "Você dá match com alguém cujo perfil realmente te faz rir.",
      ),
      choices: [
        {
          label: L("Go on a date", "Ir a una cita", "Sair num encontro"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "Dinner runs long and turns into a second date.",
                "La cena se alarga y se convierte en una segunda cita.",
                "O jantar se estende e vira um segundo encontro.",
              ),
              effects: { happiness: 5, newLover: true, money: -40 },
            },
            {
              weight: 0.5,
              text: L(
                "The conversation stalls after ten minutes.",
                "La conversación se estanca a los diez minutos.",
                "A conversa trava após dez minutos.",
              ),
              effects: { happiness: -2, confidence: -1 },
            },
          ],
        },
        {
          label: L("Delete the app", "Borrar la app", "Apagar o app"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You focus on yourself for a while.",
                "Te enfocas en ti mismo por un tiempo.",
                "Você foca em si mesmo por um tempo.",
              ),
              effects: { stress: -3, confidence: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "young_certification",
      cat: "young",
      tag: "Work",
      icon: "emoji/1f393.png",
      age: [19, 25],
      weight: 3,
      cooldown: 15,
      npc: "none",
      title: L("The Exam", "El examen", "O exame"),
      text: L(
        "A certification could open doors, but the exam is in two weeks.",
        "Una certificación podría abrir puertas, pero el examen es en dos semanas.",
        "Uma certificação pode abrir portas, mas o exame é em duas semanas.",
      ),
      choices: [
        {
          label: L("Study for it", "Estudiar para ello", "Estudar para isso"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "You pass and your resume gets a boost.",
                "Apruebas y tu currículum recibe un impulso.",
                "Você passa e seu currículo ganha um reforço.",
              ),
              effects: { smarts: 3, confidence: 3, happiness: 3 },
            },
            {
              weight: 0.3,
              text: L(
                "You miss the pass mark by two points.",
                "Fallaste la nota por dos puntos.",
                "Você perde por dois pontos.",
              ),
              effects: { happiness: -3, stress: 3 },
            },
          ],
        },
        {
          label: L("Skip it", "Saltártelo", "Pular"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You tell yourself there is always next year.",
                "Te dices que siempre hay un próximo año.",
                "Você diz a si mesmo que sempre há o ano que vem.",
              ),
              effects: { happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "young_volunteer_trip",
      cat: "young",
      tag: "Life",
      icon: "emoji/1f4e6.png",
      age: [18, 25],
      weight: 2,
      cooldown: 20,
      npc: "none",
      title: L("Go Abroad", "Ir al extranjero", "Ir para o exterior"),
      text: L(
        "A volunteer program needs hands for a month overseas.",
        "Un programa de voluntariado necesita manos por un mes en el extranjero.",
        "Um programa de voluntariado precisa de mãos por um mês no exterior.",
      ),
      choices: [
        {
          label: L("Go", "Ir", "Ir"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You build wells and come back changed.",
                "Construyes pozos y vuelves cambiado.",
                "Você constrói poços e volta transformado.",
              ),
              effects: { happiness: 6, confidence: 4, smarts: 2, money: -400 },
            },
          ],
        },
        {
          label: L("Donate instead", "Donar en su lugar", "Doar em vez disso"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Your money helps from a distance.",
                "Tu dinero ayuda desde la distancia.",
                "Seu dinheiro ajuda à distância.",
              ),
              effects: { money: -100, happiness: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "young_side_hustle",
      cat: "young",
      tag: "Money",
      icon: "emoji/1f4b0.png",
      age: [18, 25],
      weight: 4,
      cooldown: 8,
      npc: "none",
      title: L("Side Hustle", "Trabajo extra", "Renda extra"),
      text: L(
        "A small idea keeps you up at night and it might actually work.",
        "Una pequeña idea te quita el sueño y podría funcionar.",
        "Uma pequena ideia tira seu sono e pode dar certo.",
      ),
      choices: [
        {
          label: L("Launch it", "Lanzarlo", "Lançar"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "Your first customers pay and the reviews are good.",
                "Tus primeros clientes pagan y las reseñas son buenas.",
                "Seus primeiros clientes pagam e as avaliações são boas.",
              ),
              effects: { money: 180, confidence: 3, happiness: 3, stress: 2 },
            },
            {
              weight: 0.4,
              text: L(
                "Nobody buys anything for weeks.",
                "Nadie compra nada por semanas.",
                "Ninguém compra nada por semanas.",
              ),
              effects: { money: -40, happiness: -3, stress: 3 },
            },
          ],
        },
        {
          label: L("Focus on your main job", "Enfocarte en tu trabajo principal", "Focar no trabalho principal"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Your boss notices the extra focus.",
                "Tu jefe nota el enfoque extra.",
                "Seu chefe percebe o foco extra.",
              ),
              effects: { perf: 4, happiness: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "young_move_city",
      cat: "young",
      tag: "Life",
      icon: "emoji/1f3e2.png",
      age: [20, 25],
      weight: 2,
      cooldown: 30,
      npc: "none",
      title: L("A New City", "Una ciudad nueva", "Uma cidade nova"),
      text: L(
        "A job lead in another city comes with a start date and no safety net.",
        "Una oferta en otra ciudad trae fecha de inicio y ninguna red de seguridad.",
        "Uma proposta em outra cidade vem com data de início e nenhuma rede de segurança.",
      ),
      choices: [
        {
          label: L("Take the leap", "Dar el salto", "Dar o salto"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "A new city, a new start, and a mountain of boxes.",
                "Una ciudad nueva, un comienzo nuevo y una montaña de cajas.",
                "Uma cidade nova, um começo novo e uma montanha de caixas.",
              ),
              effects: { happiness: 4, stress: 3, confidence: 4, money: -300 },
            },
            {
              weight: 0.4,
              text: L(
                "The move is harder than you expected.",
                "La mudanza es más dura de lo que esperabas.",
                "A mudança é mais difícil do que você esperava.",
              ),
              effects: { happiness: -3, stress: 5, money: -300 },
            },
          ],
        },
        {
          label: L("Stay put", "Quedarte donde estás", "Ficar onde está"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep your routines and your rent.",
                "Conservas tus rutinas y tu alquiler.",
                "Você mantém sua rotina e seu aluguel.",
              ),
              effects: { happiness: -1, stress: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_house_repair",
      cat: "adult",
      tag: "Money",
      icon: "emoji/1f527.png",
      age: [26, 45],
      weight: 4,
      cooldown: 8,
      npc: "none",
      title: L("The Leak", "La fuga", "O vazamento"),
      text: L(
        "Water is pooling under the sink and the ceiling has a new stain.",
        "Se acumula agua bajo el fregadero y el techo tiene una mancha nueva.",
        "Tem água acumulada embaixo da pia e o teto tem uma mancha nova.",
      ),
      choices: [
        {
          label: L("Hire a pro", "Contratar a un profesional", "Contratar um profissional"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The leak stops and the bill is painful.",
                "La fuga se detiene y la factura duele.",
                "O vazamento para e a conta dói.",
              ),
              effects: { money: -300, stress: -2 },
            },
          ],
        },
        {
          label: L("DIY it", "Hacerlo tú mismo", "Fazer sozinho"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "It works and you feel handy.",
                "Funciona y te sientes hábil.",
                "Funciona e você se sente habilidoso.",
              ),
              effects: { money: -80, confidence: 2, happiness: 2 },
            },
            {
              weight: 0.5,
              text: L(
                "The floor gets wet and the fix costs double.",
                "El suelo se moja y el arreglo cuesta el doble.",
                "O chão molha e o conserto custa o dobro.",
              ),
              effects: { money: -450, stress: 4 },
            },
          ],
        },
        {
          label: L("Ignore it", "Ignorarlo", "Ignorar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The drip becomes a soundtrack you cannot mute.",
                "El goteo se vuelve una banda sonora que no puedes silenciar.",
                "O pinga se torna uma trilha sonora que você não consegue silenciar.",
              ),
              effects: { stress: 3, happiness: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_child_school",
      cat: "adult",
      tag: "Family",
      icon: "emoji/1f3eb.png",
      age: [26, 45],
      weight: 3,
      cooldown: 8,
      npc: "child",
      title: L("Report Card", "Boleta de calificaciones", "Boletim"),
      text: L(
        "Your child brings home a report card and a face that says trouble.",
        "Tu hijo llega a casa con una boleta y una cara que dice problemas.",
        "Seu filho chega em casa com um boletim e uma cara de problema.",
      ),
      choices: [
        {
          label: L("Help with homework", "Ayudar con la tarea", "Ajudar com a lição"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The math finally clicks and the mood lifts.",
                "Las matemáticas por fin tienen sentido y el ánimo mejora.",
                "A matemática finalmente faz sentido e o clima melhora.",
              ),
              effects: { relationship: 4, happiness: 3, smarts: 1 },
            },
          ],
        },
        {
          label: L("Push harder", "Exigir más", "Exigir mais"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The grades improve and the talking stops.",
                "Las notas mejoran y las conversaciones se acaban.",
                "As notas melhoram e as conversas acabam.",
              ),
              effects: { grades: 3, relationship: -4, stress: 2 },
            },
          ],
        },
        {
          label: L("Let them figure it out", "Dejar que lo resuelvan", "Deixar que resolvam"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "They surprise you and manage fine.",
                "Te sorprenden y se las arreglan bien.",
                "Eles te surpreendem e se viram bem.",
              ),
              effects: { relationship: 2, happiness: 2, confidence: 2 },
            },
            {
              weight: 0.4,
              text: L(
                "The next report card is rougher.",
                "La siguiente boleta es peor.",
                "O próximo boletim é pior.",
              ),
              effects: { relationship: -2, stress: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_marriage_counseling",
      cat: "adult",
      tag: "Love",
      icon: "emoji/1f48d.png",
      age: [26, 45],
      weight: 2,
      cooldown: 20,
      npc: "lover",
      title: L("The Quiet House", "La casa silenciosa", "A casa silenciosa"),
      text: L(
        "You and {first} have been talking past each other for months.",
        "Tú y {first} llevan meses hablando sin escucharse.",
        "Você e {first} estão há meses falando sem se ouvir.",
      ),
      choices: [
        {
          label: L("Go to counseling", "Ir a terapia de pareja", "Ir à terapia de casal"),
          outcomes: [
            {
              weight: 0.55,
              text: L(
                "You talk honestly and start repairing.",
                "Hablan con honestidad y empiezan a reparar.",
                "Vocês conversam com honestidade e começam a reparar.",
              ),
              effects: { relationship: 8, happiness: 4, stress: -3 },
            },
            {
              weight: 0.45,
              text: L(
                "The sessions surface what you both avoided.",
                "Las sesiones sacan lo que ambos evitaban.",
                "As sessões revelam o que ambos evitavam.",
              ),
              effects: { relationship: -3, stress: 5, happiness: -3 },
            },
          ],
        },
        {
          label: L("Avoid it", "Evitarlo", "Evitar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The distance grows quietly.",
                "La distancia crece en silencio.",
                "A distância cresce em silêncio.",
              ),
              effects: { relationship: -5, happiness: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_boss_conflict",
      cat: "adult",
      tag: "Work",
      icon: "emoji/1f4bc.png",
      age: [26, 45],
      weight: 3,
      cooldown: 8,
      npc: "boss",
      title: L("The Meeting", "La reunión", "A reunião"),
      text: L(
        "Your boss takes credit for your work in front of the whole team.",
        "Tu jefe se lleva el crédito por tu trabajo frente a todo el equipo.",
        "Seu chefe leva o crédito pelo seu trabalho na frente da equipe toda.",
      ),
      choices: [
        {
          label: L("Confront calmly", "Confrontar con calma", "Confrontar com calma"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "Your boss listens and backs off.",
                "Tu jefe escucha y retrocede.",
                "Seu chefe escuta e recua.",
              ),
              effects: { relationship: 4, confidence: 3, perf: 2 },
            },
            {
              weight: 0.5,
              text: L(
                "It becomes a fight you cannot win.",
                "Se convierte en una pelea que no puedes ganar.",
                "Vira uma briga que você não pode ganhar.",
              ),
              effects: { relationship: -5, stress: 5, perf: -3 },
            },
          ],
        },
        {
          label: L("Endure it", "Aguantar", "Aguentar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep your head down and your stomach tight.",
                "Mantienes la cabeza baja y el estómago apretado.",
                "Você mantém a cabeça baixa e o estômago apertado.",
              ),
              effects: { stress: 4, happiness: -2 },
            },
          ],
        },
        {
          label: L("Start looking", "Empezar a buscar", "Começar a procurar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You update your resume that night.",
                "Actualizas tu currículum esa noche.",
                "Você atualiza seu currículo naquela noite.",
              ),
              effects: { confidence: 2, stress: -1, setFlags: { jobHunting: true } },
            },
          ],
        },
      ],
    },
    {
      id: "adult_investment_tip",
      cat: "adult",
      tag: "Money",
      icon: "emoji/1f4c8.png",
      age: [26, 45],
      weight: 3,
      cooldown: 10,
      npc: "anyone",
      title: L("A Sure Thing", "Algo seguro", "Uma coisa certa"),
      text: L(
        "{first} swears the investment is a sure thing and that you should move fast.",
        "{first} jura que la inversión es segura y que debes actuar rápido.",
        "{first} jura que o investimento é garantido e que você deve agir rápido.",
      ),
      choices: [
        {
          label: L("Put money in", "Poner dinero", "Colocar dinheiro"),
          outcomes: [
            {
              weight: 0.4,
              text: L(
                "The tip pays off and you breathe easier.",
                "La pista da resultado y respiras más tranquilo.",
                "A dica dá certo e você respira mais aliviado.",
              ),
              effects: { money: 1200, happiness: 4, confidence: 2 },
            },
            {
              weight: 0.6,
              text: L(
                "The investment sinks without a trace.",
                "La inversión se hunde sin dejar rastro.",
                "O investimento afunda sem deixar rastro.",
              ),
              effects: { money: -700, happiness: -4, stress: 3 },
            },
          ],
        },
        {
          label: L("Do your research", "Investigar", "Pesquisar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You find the numbers do not add up.",
                "Descubres que los números no cuadran.",
                "Você descobre que os números não batem.",
              ),
              effects: { smarts: 3, confidence: 2 },
            },
          ],
        },
        {
          label: L("Pass", "Pasar", "Passar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep your savings and your peace.",
                "Conservas tus ahorros y tu tranquilidad.",
                "Você mantém suas economias e sua paz.",
              ),
              effects: { stress: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_health_kick",
      cat: "adult",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [26, 45],
      weight: 4,
      cooldown: 8,
      npc: "none",
      title: L("The Wake-Up Call", "La llamada de atención", "O alerta"),
      text: L(
        "You get winded climbing the stairs and decide something has to change.",
        "Te quedas sin aire subiendo las escaleras y decides que algo debe cambiar.",
        "Você fica sem ar subindo as escadas e decide que algo precisa mudar.",
      ),
      choices: [
        {
          label: L("Join a gym", "Ir al gimnasio", "Entrar na academia"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The first weeks hurt; the routine starts to stick.",
                "Las primeras semanas duelen; la rutina empieza a quedarse.",
                "As primeiras semanas doem; a rotina começa a pegar.",
              ),
              effects: { health: 6, confidence: 2, money: -60, happiness: 2 },
            },
          ],
        },
        {
          label: L("Fix your diet", "Cambiar tu dieta", "Mudar a dieta"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You sleep better and think clearer.",
                "Duermes mejor y piensas con más claridad.",
                "Você dorme melhor e pensa com mais clareza.",
              ),
              effects: { health: 5, stress: -2, smarts: 1 },
            },
          ],
        },
        {
          label: L("Do both", "Hacer ambas", "Fazer as duas"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You go all in, and it shows.",
                "Lo das todo, y se nota.",
                "Você vai com tudo, e dá para notar.",
              ),
              effects: { health: 9, confidence: 3, money: -100, stress: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_neighbor_dispute",
      cat: "adult",
      tag: "Social",
      icon: "emoji/1f3e0.png",
      age: [26, 45],
      weight: 3,
      cooldown: 8,
      npc: "none",
      title: L("Next Door", "Al lado", "Ao lado"),
      text: L(
        "The neighbors have started a renovation that begins at seven every morning.",
        "Los vecinos empezaron una reforma que arranca a las siete cada mañana.",
        "Os vizinhos começaram uma reforma que começa às sete da manhã.",
      ),
      choices: [
        {
          label: L("Talk it out", "Hablar las cosas", "Conversar"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You agree on quiet hours.",
                "Acuerdan horarios de silencio.",
                "Vocês combinam horários de silêncio.",
              ),
              effects: { relationship: 3, stress: -2, happiness: 2 },
            },
            {
              weight: 0.4,
              text: L(
                "The argument gets louder than the drills.",
                "La discusión se vuelve más ruidosa que los taladros.",
                "A discussão fica mais alta que as furadeiras.",
              ),
              effects: { relationship: -3, stress: 3 },
            },
          ],
        },
        {
          label: L("Report them", "Denunciarlos", "Denunciar"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "The landlord steps in and the noise stops.",
                "El casero interviene y el ruido para.",
                "O proprietário intervém e o barulho para.",
              ),
              effects: { stress: -2, relationship: -2 },
            },
            {
              weight: 0.5,
              text: L(
                "Nothing changes except the dirty looks.",
                "Nada cambia excepto las malas caras.",
                "Nada muda além dos olhares feios.",
              ),
              effects: { stress: 4, happiness: -2 },
            },
          ],
        },
        {
          label: L("Retaliate", "Vengarte", "Revide"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You turn up your music and start a war you cannot win.",
                "Subes tu música y empiezas una guerra que no puedes ganar.",
                "Você aumenta a música e começa uma guerra que não pode ganhar.",
              ),
              effects: { stress: 3, relationship: -5, happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_pet_loss",
      cat: "adult",
      tag: "Family",
      icon: "emoji/1f436.png",
      age: [26, 45],
      weight: 2,
      cooldown: 30,
      npc: "none",
      title: L("Goodbye, Old Friend", "Adiós, viejo amigo", "Adeus, velho amigo"),
      text: L(
        "Your pet is slowing down, and the vet speaks gently.",
        "Tu mascota se está apagando, y el veterinario habla con suavidad.",
        "Seu bicho está ficando lento, e o veterinário fala com delicadeza.",
      ),
      choices: [
        {
          label: L("Grieve openly", "Vivir el duelo", "Viver o luto"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You cry, you remember, and slowly you heal.",
                "Lloras, recuerdas y poco a poco sanas.",
                "Você chora, lembra e aos poucos se cura.",
              ),
              effects: { happiness: -3, stress: -2, confidence: 1 },
            },
          ],
        },
        {
          label: L("Adopt again", "Adoptar de nuevo", "Adotar de novo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "A new pair of eyes looks up at you.",
                "Un par de ojos nuevos te mira desde abajo.",
                "Um novo par de olhos olha para você.",
              ),
              effects: { happiness: 4, money: -100, relationship: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_side_project",
      cat: "adult",
      tag: "Work",
      icon: "emoji/1f4bb.png",
      age: [26, 45],
      weight: 3,
      cooldown: 10,
      npc: "none",
      title: L("After Hours", "Después del trabajo", "Depois do trabalho"),
      text: L(
        "You have an idea you cannot stop thinking about, and only nights to build it.",
        "Tienes una idea que no puedes dejar de pensar y solo noches para construirla.",
        "Você tem uma ideia que não sai da cabeça e só as noites para construí-la.",
      ),
      choices: [
        {
          label: L("Build it nights and weekends", "Construirlo de noche y fines de semana", "Construir à noite e nos fins de semana"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "It launches and finds an audience.",
                "Se lanza y encuentra público.",
                "É lançado e encontra público.",
              ),
              effects: { money: 250, confidence: 4, happiness: 3, stress: 3 },
            },
            {
              weight: 0.4,
              text: L(
                "You burn out before launch.",
                "Te agotas antes del lanzamiento.",
                "Você esgota antes do lançamento.",
              ),
              effects: { stress: 6, happiness: -3, health: -2 },
            },
          ],
        },
        {
          label: L("Keep it a hobby", "Dejarlo como pasatiempo", "Manter como hobby"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You enjoy it without the pressure.",
                "Lo disfrutas sin la presión.",
                "Você curte sem a pressão.",
              ),
              effects: { happiness: 2, stress: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_family_visit",
      cat: "adult",
      tag: "Family",
      icon: "emoji/1f3e0.png",
      age: [26, 45],
      weight: 3,
      cooldown: 6,
      npc: "parent",
      title: L("The Visit", "La visita", "A visita"),
      text: L(
        "{first} announces a visit and asks what to bring.",
        "{first} anuncia una visita y pregunta qué llevar.",
        "{first} anuncia uma visita e pergunta o que levar.",
      ),
      choices: [
        {
          label: L("Host them", "Recibirlos", "Receber"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "The house fills with noise and warmth.",
                "La casa se llena de ruido y calidez.",
                "A casa enche de barulho e calor.",
              ),
              effects: { relationship: 5, happiness: 4, stress: 2, money: -80 },
            },
            {
              weight: 0.4,
              text: L(
                "Old arguments resurface at dinner.",
                "Viejas discusiones reaparecen en la cena.",
                "Velhas discussões reaparecem no jantar.",
              ),
              effects: { relationship: -3, stress: 4, happiness: -2 },
            },
          ],
        },
        {
          label: L("Keep it short", "Que sea corto", "Manter curto"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You visit for an hour and leave intact.",
                "Visitas una hora y sales intacto.",
                "Você visita por uma hora e sai intacto.",
              ),
              effects: { relationship: 1, happiness: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_parent_move_in",
      cat: "middle",
      tag: "Family",
      icon: "emoji/1f3e0.png",
      age: [46, 64],
      weight: 3,
      cooldown: 20,
      npc: "parent",
      title: L("Moving In", "Mudarse a casa", "Mudar para casa"),
      text: L(
        "{first} can no longer live alone and the conversation lands on you.",
        "{first} ya no puede vivir sola y la conversación recae en ti.",
        "{first} não consegue mais morar sozinho e a conversa cai sobre você.",
      ),
      choices: [
        {
          label: L("Welcome them", "Recibirlos", "Receber"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The house is crowded, but nobody is alone.",
                "La casa está llena, pero nadie está solo.",
                "A casa fica cheia, mas ninguém está sozinho.",
              ),
              effects: { relationship: 5, happiness: 3, stress: 3, money: -100 },
            },
          ],
        },
        {
          label: L("Set boundaries", "Poner límites", "Estabelecer limites"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You agree on rules that keep the peace.",
                "Acuerdan reglas que mantienen la paz.",
                "Vocês combinam regras que mantêm a paz.",
              ),
              effects: { relationship: 3, stress: -1, happiness: 2 },
            },
            {
              weight: 0.4,
              text: L(
                "They take it personally.",
                "Se lo toman a pecho.",
                "Eles levam para o lado pessoal.",
              ),
              effects: { relationship: -4, stress: 4 },
            },
          ],
        },
        {
          label: L("Refuse", "Negarte", "Recusar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The guilt lingers long after the call.",
                "La culpa perdura mucho después de la llamada.",
                "A culpa permanece muito depois da ligação.",
              ),
              effects: { relationship: -6, happiness: -4 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_checkup",
      cat: "middle",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [46, 64],
      weight: 4,
      cooldown: 6,
      npc: "none",
      title: L("The Checkup", "El chequeo", "O check-up"),
      text: L(
        "A routine physical is on the calendar and you keep finding reasons to move it.",
        "Un chequeo de rutina está en el calendario y sigues buscando razones para moverlo.",
        "Um check-up de rotina está na agenda e você segue achando motivos para remarcar.",
      ),
      choices: [
        {
          label: L("Go to the appointment", "Ir a la cita", "Ir à consulta"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "The doctor catches something early.",
                "El médico detecta algo a tiempo.",
                "O médico detecta algo cedo.",
              ),
              effects: { health: 5, stress: -2, happiness: 2 },
            },
            {
              weight: 0.3,
              text: L(
                "The results mean a new routine.",
                "Los resultados implican una rutina nueva.",
                "Os resultados significam uma nova rotina.",
              ),
              effects: {
                health: -3,
                stress: 3,
                condition: {
                  id: "x_watch_health",
                  years: 2,
                  annual: { health: -1 },
                  yearText: L(
                    "You keep up with the checkups.",
                    "Sigues con los controles.",
                    "Você continua com os exames.",
                  ),
                  endText: L(
                    "Your numbers level out.",
                    "Tus números se estabilizan.",
                    "Seus números se estabilizam.",
                  ),
                },
              },
            },
          ],
        },
        {
          label: L("Postpone it", "Posponerlo", "Adiar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You tell yourself next month.",
                "Te dices que el próximo mes.",
                "Você diz a si mesmo que mês que vem.",
              ),
              effects: { stress: 2, health: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_kid_college",
      cat: "middle",
      tag: "Family",
      icon: "emoji/1f393.png",
      age: [46, 64],
      weight: 3,
      cooldown: 20,
      npc: "child",
      title: L("The Acceptance Letter", "La carta de aceptación", "A carta de aceitação"),
      text: L(
        "Your child gets into a school that costs more than you planned for.",
        "Tu hijo entra a una escuela que cuesta más de lo que planeaste.",
        "Seu filho entra numa escola que custa mais do que você planejou.",
      ),
      choices: [
        {
          label: L("Pay what you can", "Pagar lo que puedas", "Pagar o que puder"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "They leave for campus with a full car.",
                "Salen para el campus con el coche lleno.",
                "Eles partem para o campus com o carro cheio.",
              ),
              effects: { money: -800, relationship: 5, happiness: 4 },
            },
          ],
        },
        {
          label: L("Take loans", "Tomar préstamos", "Pegar empréstimo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The debt is theirs, but the door is open.",
                "La deuda es suya, pero la puerta está abierta.",
                "A dívida é deles, mas a porta está aberta.",
              ),
              effects: { relationship: 4, happiness: 2, money: -100 },
            },
          ],
        },
        {
          label: L("Push trade school", "Recomendar oficio", "Sugerir curso técnico"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "They find a path that fits.",
                "Encuentran un camino que les queda.",
                "Eles encontram um caminho que combina.",
              ),
              effects: { relationship: 3, happiness: 2 },
            },
            {
              weight: 0.5,
              text: L(
                "They resent the choice.",
                "Resienten la decisión.",
                "Eles ficam ressentidos com a escolha.",
              ),
              effects: { relationship: -4, happiness: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_reunion_plan",
      cat: "middle",
      tag: "Social",
      icon: "emoji/1f389.png",
      age: [46, 64],
      weight: 3,
      cooldown: 10,
      npc: "anyone",
      title: L("The Reunion", "La reunión", "O reencontro"),
      text: L(
        "{first} wants to organize a reunion and asks if you will help.",
        "{first} quiere organizar una reunión y pregunta si vas a ayudar.",
        "{first} quer organizar um reencontro e pergunta se você vai ajudar.",
      ),
      choices: [
        {
          label: L("Organize it", "Organizarla", "Organizar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Everyone shows up, older and louder.",
                "Todos aparecen, mayores y más ruidosos.",
                "Todos aparecem, mais velhos e mais barulhentos.",
              ),
              effects: { happiness: 5, relationship: 4, stress: 2, money: -60 },
            },
          ],
        },
        {
          label: L("Let someone else", "Dejar que otro lo haga", "Deixar outra pessoa"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You show up with a dish and no stress.",
                "Apareces con un plato y sin estrés.",
                "Você aparece com um prato e sem estresse.",
              ),
              effects: { happiness: 3, relationship: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_garden",
      cat: "middle",
      tag: "Life",
      icon: "emoji/1f3e0.png",
      age: [46, 64],
      weight: 2,
      cooldown: 10,
      npc: "none",
      title: L("The Backyard", "El patio", "O quintal"),
      text: L(
        "The backyard is bare and the weekend is wide open.",
        "El patio está pelado y el fin de semana está libre.",
        "O quintal está vazio e o fim de semana está livre.",
      ),
      choices: [
        {
          label: L("Plant a garden", "Plantar un jardín", "Plantar uma horta"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Tomatoes, herbs, and dirt under your nails.",
                "Tomates, hierbas y tierra bajo las uñas.",
                "Tomates, ervas e terra embaixo das unhas.",
              ),
              effects: { happiness: 4, health: 2, stress: -3, money: -40 },
            },
          ],
        },
        {
          label: L("Keep the lawn", "Mantener el césped", "Manter o gramado"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You mow and call it enough.",
                "Cortas el césped y lo das por suficiente.",
                "Você corta a grama e considera suficiente.",
              ),
              effects: { happiness: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_career_pivot",
      cat: "middle",
      tag: "Work",
      icon: "emoji/1f4bc.png",
      age: [46, 64],
      weight: 2,
      cooldown: 25,
      npc: "none",
      title: L("The Pivot", "El giro", "A virada"),
      text: L(
        "You have done the same work for decades and wonder what else is possible.",
        "Has hecho el mismo trabajo por décadas y te preguntas qué más es posible.",
        "Você faz o mesmo trabalho há décadas e se pergunta o que mais é possível.",
      ),
      choices: [
        {
          label: L("Change fields", "Cambiar de campo", "Mudar de área"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "The pay dips, the satisfaction climbs.",
                "El sueldo baja, la satisfacción sube.",
                "O salário cai, a satisfação sobe.",
              ),
              effects: { happiness: 6, stress: 3, money: -200, confidence: 3 },
            },
            {
              weight: 0.5,
              text: L(
                "The new field is harder than it looked.",
                "El campo nuevo es más duro de lo que parecía.",
                "A nova área é mais difícil do que parecia.",
              ),
              effects: { happiness: -3, stress: 5, money: -100 },
            },
          ],
        },
        {
          label: L("Stay the course", "Seguir el rumbo", "Seguir o curso"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You double down on what you know.",
                "Te afianzas en lo que sabes.",
                "Você aposta no que já sabe.",
              ),
              effects: { perf: 3, happiness: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_old_friend",
      cat: "middle",
      tag: "Social",
      icon: "emoji/1f4f1.png",
      age: [46, 64],
      weight: 3,
      cooldown: 10,
      npc: "anyone",
      title: L("A Familiar Number", "Un número conocido", "Um número conhecido"),
      text: L(
        "{first} from your old life sends a message out of nowhere.",
        "{first} de tu vida anterior manda un mensaje de la nada.",
        "{first} da sua vida antiga manda uma mensagem do nada.",
      ),
      choices: [
        {
          label: L("Reconnect", "Reconectar", "Reconectar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You talk for three hours like no time passed.",
                "Hablan tres horas como si no hubiera pasado el tiempo.",
                "Vocês conversam três horas como se o tempo não tivesse passado.",
              ),
              effects: { friend: 55, happiness: 5, stress: -2 },
            },
          ],
        },
        {
          label: L("Let it go", "Dejarlo pasar", "Deixar pra lá"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The number stays in your phone.",
                "El número se queda en tu teléfono.",
                "O número fica no seu celular.",
              ),
              effects: { happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_grandkid_visit",
      cat: "senior",
      tag: "Family",
      icon: "emoji/1f381.png",
      age: [65, 100],
      weight: 3,
      cooldown: 6,
      npc: "grandchild",
      title: L("Grandkid Day", "Día del nieto", "Dia do neto"),
      text: L(
        "{first} is dropped off for the afternoon with a bag of toys.",
        "{first} llega para pasar la tarde con una bolsa de juguetes.",
        "{first} chega para passar a tarde com uma sacola de brinquedos.",
      ),
      choices: [
        {
          label: L("Spoil them", "Consentirlos", "Mimar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Ice cream before dinner and no regrets.",
                "Helado antes de la cena y sin arrepentimientos.",
                "Sorvete antes do jantar e sem arrependimentos.",
              ),
              effects: { relationship: 5, happiness: 6, money: -40 },
            },
          ],
        },
        {
          label: L("Teach them something", "Enseñarles algo", "Ensinar algo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "They leave knowing how to fix a bike.",
                "Se van sabiendo arreglar una bicicleta.",
                "Eles saem sabendo consertar uma bicicleta.",
              ),
              effects: { relationship: 4, happiness: 4, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_will",
      cat: "senior",
      tag: "Money",
      icon: "emoji/1f4e6.png",
      age: [65, 100],
      weight: 2,
      cooldown: 40,
      npc: "none",
      title: L("The Will", "El testamento", "O testamento"),
      text: L(
        "The lawyer keeps calling about paperwork you have been avoiding.",
        "El abogado sigue llamando por unos papeles que has estado evitando.",
        "O advogado continua ligando sobre papéis que você vem evitando.",
      ),
      choices: [
        {
          label: L("Write it now", "Escribirlo ahora", "Escrever agora"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Everything is in order, and you sleep better.",
                "Todo queda en orden, y duermes mejor.",
                "Tudo fica em ordem, e você dorme melhor.",
              ),
              effects: { happiness: 3, stress: -4, confidence: 2 },
            },
          ],
        },
        {
          label: L("Put it off", "Dejarlo para después", "Deixar para depois"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The paperwork sits in a drawer.",
                "Los papeles se quedan en un cajón.",
                "Os papéis ficam numa gaveta.",
              ),
              effects: { stress: 2, happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_community",
      cat: "senior",
      tag: "Social",
      icon: "emoji/1f3e2.png",
      age: [65, 100],
      weight: 3,
      cooldown: 8,
      npc: "anyone",
      title: L("The Club", "El club", "O clube"),
      text: L(
        "{first} invites you to a community group that meets on Tuesdays.",
        "{first} te invita a un grupo comunitario que se reúne los martes.",
        "{first} convida você para um grupo comunitário que se encontra às terças.",
      ),
      choices: [
        {
          label: L("Join the club", "Unirte al club", "Entrar no clube"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Cards, gossip, and a reason to leave the house.",
                "Cartas, chismes y una razón para salir de casa.",
                "Cartas, fofocas e um motivo para sair de casa.",
              ),
              effects: { happiness: 5, relationship: 4, stress: -2 },
            },
          ],
        },
        {
          label: L("Stay home", "Quedarte en casa", "Ficar em casa"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The days blur together.",
                "Los días se mezclan entre sí.",
                "Os dias se misturam.",
              ),
              effects: { happiness: -2, stress: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_daily_walk",
      cat: "senior",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [65, 100],
      weight: 4,
      cooldown: 4,
      npc: "none",
      title: L("The Morning Walk", "La caminata matutina", "A caminhada matinal"),
      text: L(
        "The doctor says a short walk every morning would help.",
        "El médico dice que una caminata corta cada mañana ayudaría.",
        "O médico diz que uma caminhada curta toda manhã ajudaria.",
      ),
      choices: [
        {
          label: L("Walk every morning", "Caminar cada mañana", "Caminhar toda manhã"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Your knees complain, then cooperate.",
                "Tus rodillas se quejan y luego cooperan.",
                "Seus joelhos reclamam e depois cooperam.",
              ),
              effects: { health: 4, happiness: 3, stress: -2 },
            },
          ],
        },
        {
          label: L("Rest instead", "Descansar en su lugar", "Descansar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You save your energy for the porch.",
                "Guardas tu energía para el porche.",
                "Você guarda energia para a varanda.",
              ),
              effects: { health: -1, happiness: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_memory_lane",
      cat: "senior",
      tag: "Family",
      icon: "emoji/1f9e9.png",
      age: [65, 100],
      weight: 3,
      cooldown: 8,
      npc: "none",
      title: L("Memory Lane", "El baúl de los recuerdos", "Baú de memórias"),
      text: L(
        "Someone asks about the old days and the stories come flooding back.",
        "Alguien pregunta por los viejos tiempos y las historias vuelven en tropel.",
        "Alguém pergunta sobre os velhos tempos e as histórias voltam em enxurrada.",
      ),
      choices: [
        {
          label: L("Tell the stories", "Contar las historias", "Contar as histórias"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The room leans in and laughs at the old parts.",
                "La sala se acerca y se ríe de las partes viejas.",
                "A sala se aproxima e ri das partes antigas.",
              ),
              effects: { happiness: 5, relationship: 3, stress: -2 },
            },
          ],
        },
        {
          label: L("Write them down", "Escribirlas", "Escrever"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You fill a notebook with a whole life.",
                "Llenas un cuaderno con una vida entera.",
                "Você enche um caderno com uma vida inteira.",
              ),
              effects: { happiness: 4, smarts: 2, confidence: 2 },
            },
          ],
        },
      ],
    },
  );
})();
