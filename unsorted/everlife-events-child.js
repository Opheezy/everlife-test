/*! Everlife Events — childhood (0–5) and elementary (6–10). window.EVERLIFE_EVENTS */
(function () {
  "use strict";
  const L = (en, es, pt) => ({ en: en, es: es, pt: pt });
  const P = (window.EVERLIFE_EVENTS = window.EVERLIFE_EVENTS || []);

  P.push(
    {
      id: "child_first_word",
      cat: "child",
      tag: "Family",
      icon: "emoji/1f476.png",
      age: [0, 2],
      weight: 6,
      cooldown: 99,
      once: true,
      npc: "parent",
      title: L("First Word", "Primera palabra", "Primeira palavra"),
      text: L(
        "You point at the family dog and say your first word. Your {role} freezes, then cheers.",
        "Señalas al perro de la familia y dices tu primera palabra. Tu {role} se queda quieto y luego celebra.",
        "Você aponta para o cachorro da família e diz sua primeira palavra. Seu {role} congela e depois comemora.",
      ),
      choices: [
        {
          label: L("Say it again", "Decirla otra vez", "Dizer de novo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You repeat it louder and the whole room claps.",
                "La repites más fuerte y toda la habitación aplaude.",
                "Você repete mais alto e a sala inteira aplaude.",
              ),
              effects: { happiness: 6, relationship: 5, smarts: 2, confidence: 2 },
            },
          ],
        },
        {
          label: L("Go back to babbling", "Volver a balbucear", "Voltar a balbuciar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You blow a raspberry and your {role} laughs anyway.",
                "Haces un sonido con la lengua y tu {role} se ríe igual.",
                "Você faz uma careta e seu {role} ri mesmo assim.",
              ),
              effects: { happiness: 3, relationship: 3, health: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "child_first_bike",
      cat: "child",
      tag: "Life",
      icon: "emoji/1f6b2.png",
      age: [4, 9],
      weight: 5,
      cooldown: 10,
      npc: "parent",
      title: L("First Bike", "Primera bici", "Primeira bicicleta"),
      text: L(
        "A shiny new bike waits in the driveway. Your {role} says it's time to learn.",
        "Una bici nueva brilla en la entrada. Tu {role} dice que es hora de aprender.",
        "Uma bicicleta nova brilha na entrada. Seu {role} diz que é hora de aprender.",
      ),
      choices: [
        {
          label: L("Get on and try", "Subirte e intentarlo", "Subir e tentar"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You wobble, fall once, then ride all the way down the street.",
                "Tambaleas, caes una vez y luego pedaleas toda la calle.",
                "Você cambaleia, cai uma vez e depois pedala a rua inteira.",
              ),
              effects: { happiness: 8, confidence: 6, health: -1 },
            },
            {
              weight: 0.4,
              text: L(
                "The bike tips over and you scrape your knee, but your {role} cheers you on.",
                "La bici se vuelca y te raspas la rodilla, pero tu {role} te anima.",
                "A bicicleta tomba e você rala o joelho, mas seu {role} torce por você.",
              ),
              effects: { happiness: 2, health: -4, relationship: 2 },
            },
          ],
        },
        {
          label: L("Ask for training wheels", "Pedir rueditas", "Pedir rodinhas"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You ride safely with training wheels and feel a little braver.",
                "Pedaleas seguro con rueditas y te sientes un poco más valiente.",
                "Você pedala seguro com rodinhas e se sente um pouco mais corajoso.",
              ),
              effects: { happiness: 3, confidence: 1, relationship: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "child_imaginary_friend",
      cat: "child",
      tag: "Life",
      icon: "emoji/1f9d1.png",
      age: [3, 6],
      weight: 4,
      cooldown: 12,
      npc: "none",
      title: L("Imaginary Friend", "Amigo imaginario", "Amigo imaginário"),
      text: L(
        "You invent a friend who lives under the stairs and only talks to you.",
        "Inventas un amigo que vive bajo la escalera y solo habla contigo.",
        "Você inventa um amigo que mora embaixo da escada e só fala com você.",
      ),
      choices: [
        {
          label: L("Play along", "Seguirle el juego", "Entrar na brincadeira"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You spend the afternoon in a wild adventure only you can see.",
                "Pasas la tarde en una aventura salvaje que solo tú puedes ver.",
                "Você passa a tarde numa aventura selvagem que só você consegue ver.",
              ),
              effects: { happiness: 6, smarts: 2, confidence: 2 },
            },
          ],
        },
        {
          label: L("Tell your {role} the truth", "Contarle la verdad a tu {role}", "Contar a verdade ao seu {role}"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Your {role} smiles and says it's fine to have a big imagination.",
                "Tu {role} sonríe y dice que está bien tener mucha imaginación.",
                "Seu {role} sorri e diz que não há problema em ter muita imaginação.",
              ),
              effects: { happiness: 2, relationship: 3, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "child_sick_night",
      cat: "child",
      tag: "Family",
      icon: "emoji/1f3e5.png",
      age: [1, 6],
      weight: 4,
      cooldown: 8,
      npc: "parent",
      title: L("Sick Night", "Noche de fiebre", "Noite de febre"),
      text: L(
        "You wake up with a fever and a scratchy throat. Your {role} is asleep down the hall.",
        "Despiertas con fiebre y dolor de garganta. Tu {role} duerme al final del pasillo.",
        "Você acorda com febre e dor de garganta. Seu {role} dorme no fim do corredor.",
      ),
      choices: [
        {
          label: L("Wake your {role}", "Despertar a tu {role}", "Acordar seu {role}"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Your {role} makes you soup and sits with you until you fall asleep.",
                "Tu {role} te prepara sopa y se queda contigo hasta que te duermes.",
                "Seu {role} prepara sopa e fica com você até você adormecer.",
              ),
              effects: { health: 6, happiness: 3, relationship: 4 },
            },
          ],
        },
        {
          label: L("Tough it out alone", "Aguantar solo", "Aguentar sozinho"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You curl up under the blankets and wait for morning.",
                "Te acurrucas bajo las cobijas y esperas a que amanezca.",
                "Você se encolhe sob as cobertas e espera amanhecer.",
              ),
              effects: { health: -5, happiness: -2, confidence: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "child_stray_pet",
      cat: "child",
      tag: "Family",
      icon: "emoji/1f9d1.png",
      age: [5, 10],
      weight: 4,
      cooldown: 10,
      npc: "parent",
      title: L("Stray Pet", "Mascota callejera", "Animal de rua"),
      text: L(
        "A skinny stray follows you home and waits by the door, wagging its tail.",
        "Un animal flaco te sigue a casa y espera junto a la puerta moviendo la cola.",
        "Um animal magro segue você até em casa e espera na porta abanando o rabo.",
      ),
      choices: [
        {
          label: L("Beg to keep it", "Rogar para quedártelo", "Implorar para ficar"),
          outcomes: [
            {
              weight: 0.65,
              text: L(
                "Your {role} sighs, buys food, and the stray becomes family.",
                "Tu {role} suspira, compra comida y el animal se vuelve familia.",
                "Seu {role} suspira, compra comida e o animal vira família.",
              ),
              effects: { happiness: 9, relationship: 3, money: -80 },
            },
            {
              weight: 0.35,
              text: L(
                "Your {role} says no and drives it to the shelter while you cry.",
                "Tu {role} dice que no y lo lleva al refugio mientras lloras.",
                "Seu {role} diz não e leva o animal ao abrigo enquanto você chora.",
              ),
              effects: { happiness: -6, relationship: -2 },
            },
          ],
        },
        {
          label: L("Leave it outside", "Dejarlo afuera", "Deixar do lado de fora"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You leave a bowl of water out, but the stray is gone by morning.",
                "Dejas un plato de agua, pero el animal se fue al amanecer.",
                "Você deixa um prato de água, mas o animal some ao amanhecer.",
              ),
              effects: { happiness: -2, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "child_store_tantrum",
      cat: "child",
      tag: "Family",
      icon: "emoji/1f355.png",
      age: [2, 5],
      weight: 4,
      cooldown: 8,
      npc: "parent",
      title: L("Store Tantrum", "Berrinche en la tienda", "Birra na loja"),
      text: L(
        "At the store, you spot the candy you want. Your {role} says no.",
        "En la tienda ves el dulce que quieres. Tu {role} dice que no.",
        "Na loja, você vê o doce que quer. Seu {role} diz não.",
      ),
      choices: [
        {
          label: L("Scream until you get it", "Gritar hasta conseguirlo", "Gritar até conseguir"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "Your {role} gives in just to stop the stares. You win the candy.",
                "Tu {role} cede solo para que dejen de mirar. Ganas el dulce.",
                "Seu {role} cede só para pararem de olhar. Você ganha o doce.",
              ),
              effects: { happiness: 4, relationship: -2, health: -1 },
            },
            {
              weight: 0.5,
              text: L(
                "Your {role} carries you out of the store while you kick and scream.",
                "Tu {role} te saca de la tienda mientras pataleas y gritas.",
                "Seu {role} tira você da loja enquanto você chuta e grita.",
              ),
              effects: { happiness: -4, relationship: -3 },
            },
          ],
        },
        {
          label: L("Stay quiet", "Quedarte callado", "Ficar quieto"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You pout but behave, and your {role} buys you a small treat later.",
                "Haces pucheros pero te portas bien, y tu {role} te compra un pequeño premio después.",
                "Você faz bico mas se comporta, e seu {role} compra um pequeno agrado depois.",
              ),
              effects: { happiness: 2, relationship: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "child_first_school_day",
      cat: "child",
      tag: "School",
      icon: "emoji/1f3eb.png",
      age: [5, 7],
      weight: 6,
      cooldown: 20,
      npc: "parent",
      title: L("First Day of School", "Primer día de clases", "Primeiro dia de aula"),
      text: L(
        "The classroom door looms. Your {role} kneels and tells you it will be fine.",
        "La puerta del salón se ve enorme. Tu {role} se agacha y te dice que todo saldrá bien.",
        "A porta da sala parece enorme. Seu {role} se agacha e diz que vai ficar tudo bem.",
      ),
      choices: [
        {
          label: L("Walk in bravely", "Entrar con valentía", "Entrar com coragem"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "You march in and a kid offers you the seat next to them.",
                "Entras decidido y un niño te ofrece el asiento a su lado.",
                "Você entra decidido e uma criança oferece o lugar ao lado dela.",
              ),
              effects: { happiness: 5, confidence: 5, friend: 55 },
            },
            {
              weight: 0.3,
              text: L(
                "You freeze at the door, but the teacher gently guides you in.",
                "Te quedas paralizado en la puerta, pero la maestra te guía con suavidad.",
                "Você congela na porta, mas a professora gentilmente o conduz para dentro.",
              ),
              effects: { happiness: 1, confidence: -2, relationship: 1 },
            },
          ],
        },
        {
          label: L("Cling to your {role}", "Aferrarte a tu {role}", "Se agarrar ao seu {role}"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You cry until your {role} leaves, then quietly sit alone.",
                "Lloras hasta que tu {role} se va, luego te sientas solo en silencio.",
                "Você chora até seu {role} sair, depois senta sozinho em silêncio.",
              ),
              effects: { happiness: -2, confidence: -2, relationship: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "child_playground_game",
      cat: "child",
      tag: "Social",
      icon: "emoji/26bd.png",
      age: [4, 9],
      weight: 5,
      cooldown: 6,
      npc: "none",
      title: L("Playground Game", "Juego en el patio", "Jogo no pátio"),
      text: L(
        "A group of kids is starting a game. They wave you over.",
        "Un grupo de niños empieza un juego. Te hacen señas para que te acerques.",
        "Um grupo de crianças começa um jogo. Elas acenam para você ir.",
      ),
      choices: [
        {
          label: L("Join in", "Unirte", "Entrar no jogo"),
          outcomes: [
            {
              weight: 0.65,
              text: L(
                "You score the winning point and everyone cheers.",
                "Anotas el punto de la victoria y todos celebran.",
                "Você marca o ponto da vitória e todos comemoram.",
              ),
              effects: { happiness: 6, confidence: 3, friend: 60 },
            },
            {
              weight: 0.35,
              text: L(
                "You trip on the first play and the game moves on without you.",
                "Tropiezas en la primera jugada y el juego sigue sin ti.",
                "Você tropeça na primeira jogada e o jogo segue sem você.",
              ),
              effects: { happiness: -3, confidence: -2 },
            },
          ],
        },
        {
          label: L("Watch from the bench", "Mirar desde la banca", "Observar do banco"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You study how they play and promise yourself you'll join tomorrow.",
                "Observas cómo juegan y te prometes que mañana te unirás.",
                "Você observa como eles jogam e promete que amanhã vai participar.",
              ),
              effects: { happiness: -1, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "child_wall_art",
      cat: "child",
      tag: "Family",
      icon: "emoji/1f3a8.png",
      age: [2, 6],
      weight: 3,
      cooldown: 10,
      npc: "parent",
      title: L("Wall Art", "Arte en la pared", "Arte na parede"),
      text: L(
        "You find a marker and turn the hallway wall into a masterpiece.",
        "Encuentras un marcador y conviertes la pared del pasillo en una obra maestra.",
        "Você encontra um marcador e transforma a parede do corredor numa obra-prima.",
      ),
      choices: [
        {
          label: L("Show your {role}", "Mostrárselo a tu {role}", "Mostrar ao seu {role}"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "Your {role} laughs, takes a photo, and hangs a real canvas up for you.",
                "Tu {role} se ríe, toma una foto y cuelga un lienzo de verdad para ti.",
                "Seu {role} ri, tira uma foto e pendura uma tela de verdade para você.",
              ),
              effects: { happiness: 4, confidence: 3, relationship: 2 },
            },
            {
              weight: 0.5,
              text: L(
                "Your {role} sighs and makes you scrub the wall clean.",
                "Tu {role} suspira y te hace limpiar la pared.",
                "Seu {role} suspira e faz você limpar a parede.",
              ),
              effects: { happiness: -3, relationship: -1 },
            },
          ],
        },
        {
          label: L("Hide the evidence", "Esconder la evidencia", "Esconder a evidência"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The drawing stays hidden until a guest points it out weeks later.",
                "El dibujo sigue escondido hasta que un invitado lo señala semanas después.",
                "O desenho fica escondido até um visitante apontá-lo semanas depois.",
              ),
              effects: { happiness: -2, confidence: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "elem_spelling_bee",
      cat: "elementary",
      tag: "School",
      icon: "emoji/1f4da.png",
      age: [7, 10],
      weight: 5,
      cooldown: 8,
      npc: "teacher",
      title: L("Spelling Bee", "Concurso de ortografía", "Soletrando"),
      text: L(
        "Your teacher picks you for the school spelling bee.",
        "Tu maestro te elige para el concurso de ortografía de la escuela.",
        "Seu professor escolhe você para o soletrando da escola.",
      ),
      choices: [
        {
          label: L("Study every night", "Estudiar cada noche", "Estudar toda noite"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You spell the final word perfectly and win the trophy.",
                "Deletreas la última palabra a la perfección y ganas el trofeo.",
                "Você soletra a última palavra perfeitamente e ganha o troféu.",
              ),
              effects: { smarts: 8, confidence: 6, happiness: 6, fame: 2 },
            },
            {
              weight: 0.4,
              text: L(
                "You miss one letter and finish second, but you learned a lot.",
                "Fallan una letra y quedas segundo, pero aprendiste mucho.",
                "Você erra uma letra e fica em segundo, mas aprendeu muito.",
              ),
              effects: { smarts: 4, happiness: -2, confidence: 1 },
            },
          ],
        },
        {
          label: L("Wing it", "Improvisar", "Improvisar"),
          outcomes: [
            {
              weight: 0.3,
              text: L(
                "Luck is on your side and you make it to the final round.",
                "La suerte está de tu lado y llegas a la ronda final.",
                "A sorte está do seu lado e você chega à rodada final.",
              ),
              effects: { smarts: 3, confidence: 4, happiness: 3 },
            },
            {
              weight: 0.7,
              text: L(
                "You freeze on an easy word and hear a few snickers.",
                "Te bloqueas con una palabra fácil y escuchas algunas risitas.",
                "Você trava numa palavra fácil e ouve algumas risadinhas.",
              ),
              effects: { happiness: -4, stress: 4, confidence: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "elem_soccer_tryout",
      cat: "elementary",
      tag: "School",
      icon: "emoji/26bd.png",
      age: [7, 10],
      weight: 4,
      cooldown: 10,
      npc: "teacher",
      title: L("Soccer Tryout", "Prueba de fútbol", "Peneira de futebol"),
      text: L(
        "The school team is holding tryouts after class today.",
        "El equipo de la escuela hace pruebas después de clases hoy.",
        "O time da escola faz peneiras depois da aula hoje.",
      ),
      choices: [
        {
          label: L("Try out", "Intentarlo", "Tentar"),
          outcomes: [
            {
              weight: 0.55,
              text: L(
                "You make the team and get a jersey with your name on it.",
                "Entras al equipo y recibes una camiseta con tu nombre.",
                "Você entra no time e ganha uma camisa com seu nome.",
              ),
              effects: { happiness: 8, health: 4, confidence: 4, friend: 55 },
            },
            {
              weight: 0.45,
              text: L(
                "You don't make the cut, but the coach invites you to practice anyway.",
                "No quedas seleccionado, pero el entrenador te invita a practicar igual.",
                "Você não é selecionado, mas o técnico convida você para treinar mesmo assim.",
              ),
              effects: { happiness: -4, health: 2, confidence: -1 },
            },
          ],
        },
        {
          label: L("Skip it", "Saltártelo", "Pular"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You go home early and watch TV instead.",
                "Te vas a casa temprano y ves televisión.",
                "Você vai para casa cedo e assiste TV.",
              ),
              effects: { happiness: 1, health: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "elem_bully",
      cat: "elementary",
      tag: "School",
      icon: "emoji/1f4a5.png",
      age: [7, 10],
      weight: 4,
      cooldown: 6,
      npc: "classmate",
      title: L("Playground Bully", "Abusón del patio", "Valentão do pátio"),
      text: L(
        "A bigger kid knocks your lunch tray out of your hands and laughs.",
        "Un niño más grande tira tu bandeja de comida y se ríe.",
        "Uma criança maior derruba sua bandeja de comida e ri.",
      ),
      choices: [
        {
          label: L("Stand up to them", "Enfrentarlo", "Enfrentar ele"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "You shove back hard enough that they back off and mutter an apology.",
                "Empujas con fuerza suficiente para que se aleje y murmure una disculpa.",
                "Você empurra com força suficiente para ele recuar e murmurar uma desculpa.",
              ),
              effects: { confidence: 6, happiness: 4, relationship: -2 },
            },
            {
              weight: 0.5,
              text: L(
                "It turns into a scuffle. You both get sent to the principal's office.",
                "Se convierte en una pelea. Ambos van a la oficina del director.",
                "Vira uma briga. Os dois vão para a sala do diretor.",
              ),
              effects: { health: -3, grades: -1, trouble: 1, confidence: 3 },
            },
          ],
        },
        {
          label: L("Tell the teacher", "Decírselo al maestro", "Contar ao professor"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "The teacher talks to them and the bullying stops.",
                "El maestro habla con ellos y el acoso se detiene.",
                "O professor conversa com eles e o bullying para.",
              ),
              effects: { happiness: 3, confidence: 1, relationship: 2 },
            },
            {
              weight: 0.3,
              text: L(
                "The kid calls you a snitch, and a few classmates go quiet around you.",
                "El niño te llama soplón y algunos compañeros se alejan de ti.",
                "O garoto chama você de dedo-duro e alguns colegas se afastam de você.",
              ),
              effects: { happiness: -3, relationship: -4, stress: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "elem_school_play",
      cat: "elementary",
      tag: "School",
      icon: "emoji/1f3ad.png",
      age: [7, 10],
      weight: 4,
      cooldown: 10,
      npc: "teacher",
      title: L("School Play", "Obra escolar", "Peça da escola"),
      text: L(
        "Auditions for the school play are after school. Your teacher thinks you'd be great.",
        "Las audiciones para la obra escolar son después de clases. Tu maestro cree que lo harías genial.",
        "As audições para a peça da escola são depois da aula. Seu professor acha que você seria ótimo.",
      ),
      choices: [
        {
          label: L("Audition for the lead", "Audicionar para el papel principal", "Audição para o papel principal"),
          outcomes: [
            {
              weight: 0.55,
              text: L(
                "You land the lead role and the whole school talks about it.",
                "Consigues el papel principal y toda la escuela lo comenta.",
                "Você ganha o papel principal e a escola inteira comenta.",
              ),
              effects: { happiness: 8, confidence: 7, fame: 2, friend: 55 },
            },
            {
              weight: 0.45,
              text: L(
                "You get a smaller part, but you still steal a scene or two.",
                "Obtienes un papel más pequeño, pero igual te robas una escena o dos.",
                "Você fica com um papel menor, mas ainda rouba uma cena ou outra.",
              ),
              effects: { happiness: 3, confidence: 3 },
            },
          ],
        },
        {
          label: L("Work backstage", "Trabajar tras bambalinas", "Trabalhar nos bastidores"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You run the lights and discover you love making things work.",
                "Manejas las luces y descubres que te encanta hacer que las cosas funcionen.",
                "Você opera as luzes e descobre que adora fazer as coisas funcionarem.",
              ),
              effects: { smarts: 4, confidence: 2, happiness: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "elem_cheat_test",
      cat: "elementary",
      tag: "School",
      icon: "emoji/1f4dd.png",
      age: [8, 10],
      weight: 4,
      cooldown: 8,
      npc: "teacher",
      title: L("The Big Test", "El examen importante", "A prova importante"),
      text: L(
        "Everyone else seems to know the answers. The kid beside you leaves their paper open.",
        "Todos parecen saber las respuestas. El niño de al lado deja su hoja abierta.",
        "Todos parecem saber as respostas. A criança ao lado deixa a folha aberta.",
      ),
      choices: [
        {
          label: L("Copy a few answers", "Copiar algunas respuestas", "Copiar algumas respostas"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "You get away with a decent grade, but your stomach flips every time you think about it.",
                "Sales con una nota decente, pero sientes un nudo en el estómago cada vez que lo piensas.",
                "Você se safa com uma nota decente, mas sente um nó no estômago sempre que pensa nisso.",
              ),
              effects: { grades: 4, stress: 3, happiness: -1 },
            },
            {
              weight: 0.5,
              text: L(
                "The teacher sees you and takes your paper. Your parents are called.",
                "La maestra te ve y toma tu hoja. Llaman a tus padres.",
                "A professora vê e pega sua folha. Seus pais são chamados.",
              ),
              effects: { grades: -6, trouble: 1, happiness: -5, stress: 4 },
            },
          ],
        },
        {
          label: L("Do your best", "Dar lo mejor de ti", "Dar o seu melhor"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You get a solid score and feel proud of the work.",
                "Obtienes una buena nota y te sientes orgulloso del trabajo.",
                "Você tira uma nota sólida e se sente orgulhoso do trabalho.",
              ),
              effects: { grades: 3, smarts: 2, confidence: 2 },
            },
            {
              weight: 0.4,
              text: L(
                "You do worse than you hoped, but the teacher offers extra help.",
                "Te va peor de lo que esperabas, pero el maestro ofrece ayuda extra.",
                "Você vai pior do que esperava, mas o professor oferece ajuda extra.",
              ),
              effects: { grades: -2, smarts: 1, relationship: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "elem_birthday_invite",
      cat: "elementary",
      tag: "Social",
      icon: "emoji/1f37f.png",
      age: [6, 10],
      weight: 4,
      cooldown: 6,
      npc: "classmate",
      title: L("Birthday Invite", "Invitación de cumpleaños", "Convite de aniversário"),
      text: L(
        "A classmate hands you an invitation to their birthday party this weekend.",
        "Un compañero te entrega una invitación a su fiesta de cumpleaños este fin de semana.",
        "Um colega entrega um convite para a festa de aniversário dele neste fim de semana.",
      ),
      choices: [
        {
          label: L("Go to the party", "Ir a la fiesta", "Ir à festa"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "You eat too much cake and leave with a new friend.",
                "Comes demasiado pastel y te vas con un nuevo amigo.",
                "Você come bolo demais e sai com um novo amigo.",
              ),
              effects: { happiness: 6, friend: 60, health: -1 },
            },
            {
              weight: 0.3,
              text: L(
                "You barely know anyone and spend most of it by the snack table.",
                "Apenas conoces a alguien y pasas casi todo el tiempo junto a la mesa de bocadillos.",
                "Você quase não conhece ninguém e passa a maior parte do tempo perto da mesa de salgados.",
              ),
              effects: { happiness: -2, relationship: -1 },
            },
          ],
        },
        {
          label: L("Stay home", "Quedarte en casa", "Ficar em casa"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You stay home and the class talks about the party all week.",
                "Te quedas en casa y la clase habla de la fiesta toda la semana.",
                "Você fica em casa e a turma fala da festa a semana inteira.",
              ),
              effects: { happiness: -2, smarts: 1, relationship: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "elem_pocket_money",
      cat: "elementary",
      tag: "Money",
      icon: "emoji/1f4b0.png",
      age: [6, 10],
      weight: 4,
      cooldown: 6,
      npc: "parent",
      title: L("Pocket Money", "Dinero de bolsillo", "Mesada"),
      text: L(
        "Your {role} hands you a little pocket money and tells you to use it wisely.",
        "Tu {role} te da un poco de dinero y te dice que lo uses con sabiduría.",
        "Seu {role} entrega um pouco de dinheiro e diz para usar com sabedoria.",
      ),
      choices: [
        {
          label: L("Save it", "Ahorrarlo", "Guardar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You hide it in a jar and feel a strange sense of pride.",
                "Lo escondes en un frasco y sientes un extraño orgullo.",
                "Você esconde num pote e sente um estranho orgulho.",
              ),
              effects: { money: 80, smarts: 2, happiness: 1 },
            },
          ],
        },
        {
          label: L("Spend it on candy", "Gastarlo en dulces", "Gastar em doces"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You spend it all before dinner and regret it by bedtime.",
                "Lo gastas todo antes de la cena y te arrepientes a la hora de dormir.",
                "Você gasta tudo antes do jantar e se arrepende na hora de dormir.",
              ),
              effects: { money: 20, happiness: 5, health: -2 },
            },
          ],
        },
      ],
    },
  );
})();
