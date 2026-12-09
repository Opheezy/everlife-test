/*! Everlife Events — extra batch 2: closes the ~150 phase-1 set. window.EVERLIFE_EVENTS */
(function () {
  "use strict";
  const L = (en, es, pt) => ({ en: en, es: es, pt: pt });
  const P = (window.EVERLIFE_EVENTS = window.EVERLIFE_EVENTS || []);

  P.push(
    {
      id: "child_school_bus",
      cat: "child",
      tag: "School",
      icon: "emoji/1f3eb.png",
      age: [6, 10],
      weight: 3,
      cooldown: 6,
      npc: "classmate",
      title: L("The Bus", "El autobús", "O ônibus"),
      text: L(
        "The bus doors open and every seat is a social decision.",
        "Las puertas del autobús se abren y cada asiento es una decisión social.",
        "As portas do ônibus se abrem e cada assento é uma decisão social.",
      ),
      choices: [
        {
          label: L("Sit up front", "Sentarte adelante", "Sentar na frente"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The driver knows your name by the end of the week.",
                "El conductor ya sabe tu nombre al final de la semana.",
                "O motorista já sabe seu nome no fim da semana.",
              ),
              effects: { happiness: 2, popularity: 1, smarts: 1 },
            },
          ],
        },
        {
          label: L("Claim the back seat", "Tomar el asiento de atrás", "Pegar o banco de trás"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "{first} saves you a seat and the ride is loud and fun.",
                "{first} te guarda un asiento y el viaje es ruidoso y divertido.",
                "{first} guarda um lugar para você e a viagem é barulhenta e divertida.",
              ),
              effects: { friend: 50, popularity: 3, happiness: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "child_lost_in_store",
      cat: "child",
      tag: "Family",
      icon: "emoji/1f3e0.png",
      age: [4, 8],
      weight: 2,
      cooldown: 10,
      npc: "parent",
      title: L("Lost in the Aisles", "Perdido entre los pasillos", "Perdido nos corredores"),
      text: L(
        "One moment {first} is beside you, and the next the store is a maze.",
        "Un momento {first} está a tu lado y al siguiente la tienda es un laberinto.",
        "Num momento {first} está ao seu lado, no outro a loja é um labirinto.",
      ),
      choices: [
        {
          label: L("Stay where you are", "Quedarte donde estás", "Ficar onde está"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "{first} finds you in a minute, teary but safe.",
                "{first} te encuentra en un minuto, lloroso pero a salvo.",
                "{first} te encontra em um minuto, choroso mas seguro.",
              ),
              effects: { happiness: -1, stress: -2, relationship: 2 },
            },
          ],
        },
        {
          label: L("Wander to find them", "Caminar para buscarlos", "Andar para achá-los"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "A stranger walks you to the front desk.",
                "Un desconocido te lleva al mostrador.",
                "Um estranho leva você até a recepção.",
              ),
              effects: { stress: 4, happiness: -3 },
            },
            {
              weight: 0.5,
              text: L(
                "You find them two aisles over.",
                "Los encuentras dos pasillos más allá.",
                "Você os encontra dois corredores adiante.",
              ),
              effects: { happiness: 1, confidence: 1, stress: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "child_piano_lessons",
      cat: "child",
      tag: "School",
      icon: "emoji/1f3b9.png",
      age: [6, 10],
      weight: 2,
      cooldown: 20,
      npc: "parent",
      title: L("Piano Lessons", "Clases de piano", "Aulas de piano"),
      text: L(
        "{first} signs you up for piano and the first scale sounds terrible.",
        "{first} te inscribe en piano y la primera escala suena terrible.",
        "{first} inscreve você no piano e a primeira escala soa terrível.",
      ),
      choices: [
        {
          label: L("Practice daily", "Practicar a diario", "Praticar todo dia"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Scales turn into a song you can play for company.",
                "Las escalas se convierten en una canción que tocas para las visitas.",
                "As escalas viram uma música que você toca para as visitas.",
              ),
              effects: { smarts: 2, confidence: 2, happiness: 2 },
            },
          ],
        },
        {
          label: L("Quit after a month", "Dejarlo tras un mes", "Desistir após um mês"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "{first} sighs but lets it go.",
                "{first} suspira pero lo deja pasar.",
                "{first} suspira mas deixa pra lá.",
              ),
              effects: { happiness: 1, relationship: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "child_best_friend_move",
      cat: "child",
      tag: "Social",
      icon: "emoji/1f4e6.png",
      age: [7, 10],
      weight: 2,
      cooldown: 20,
      npc: "friend",
      title: L("Moving Away", "Mudarse lejos", "Mudar-se para longe"),
      text: L(
        "{first} tells you the family is moving at the end of the month.",
        "{first} te dice que su familia se muda a fin de mes.",
        "{first} conta que a família vai se mudar no fim do mês.",
      ),
      choices: [
        {
          label: L("Exchange addresses", "Intercambiar direcciones", "Trocar endereços"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Letters turn into a friendship that survives the move.",
                "Las cartas se convierten en una amistad que sobrevive la mudanza.",
                "As cartas viram uma amizade que sobrevive à mudança.",
              ),
              effects: { friend: 55, happiness: 3 },
            },
          ],
        },
        {
          label: L("Say a quick goodbye", "Despedirte rápido", "Despedir-se rápido"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The empty seat at lunch stays empty.",
                "El asiento vacío en el almuerzo sigue vacío.",
                "O lugar vazio no almoço continua vazio.",
              ),
              effects: { happiness: -3, stress: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_curfew",
      cat: "teen",
      tag: "Family",
      icon: "emoji/1f3e0.png",
      age: [13, 17],
      weight: 3,
      cooldown: 6,
      npc: "parent",
      title: L("Curfew", "Toque de queda", "Toque de recolher"),
      text: L(
        "The clock says eleven and the front door is locked.",
        "El reloj marca las once y la puerta principal está cerrada.",
        "O relógio marca onze e a porta da frente está trancada.",
      ),
      choices: [
        {
          label: L("Break it once", "Romperlo una vez", "Quebrar uma vez"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "You get grounded and the lecture is loud.",
                "Quedas castigado y la charla es ruidosa.",
                "Você fica de castigo e o sermão é alto.",
              ),
              effects: { happiness: -3, stress: 3, relationship: -3 },
            },
            {
              weight: 0.5,
              text: L(
                "You slip in unseen and feel the rush.",
                "Entras sin ser visto y sientes la adrenalina.",
                "Você entra sem ser visto e sente a adrenalina.",
              ),
              effects: { happiness: 3, stress: 2, confidence: 1 },
            },
          ],
        },
        {
          label: L("Renegotiate", "Renegociar", "Renegociar"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You get a later curfew and more trust.",
                "Consigues un toque de queda más tarde y más confianza.",
                "Você ganha um horário mais tarde e mais confiança.",
              ),
              effects: { relationship: 4, happiness: 3, confidence: 2 },
            },
            {
              weight: 0.4,
              text: L(
                "{first} says no and means it.",
                "{first} dice que no y lo dice en serio.",
                "{first} diz não e fala sério.",
              ),
              effects: { happiness: -2, stress: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_school_election",
      cat: "teen",
      tag: "School",
      icon: "emoji/1f46e.png",
      age: [14, 17],
      weight: 3,
      cooldown: 12,
      npc: "classmate",
      title: L("Class Election", "Elección de clase", "Eleição de classe"),
      text: L(
        "The class needs a president and the posters are already going up.",
        "La clase necesita un presidente y los carteles ya están apareciendo.",
        "A turma precisa de um presidente e os cartazes já estão aparecendo.",
      ),
      choices: [
        {
          label: L("Run for president", "Postularte a presidente", "Candidatar-se a presidente"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "You win and the hallway knows your name.",
                "Ganas y el pasillo conoce tu nombre.",
                "Você vence e o corredor conhece seu nome.",
              ),
              effects: { popularity: 6, confidence: 4, happiness: 4 },
            },
            {
              weight: 0.5,
              text: L(
                "You lose but give a speech you are proud of.",
                "Pierdes pero das un discurso del que te sientes orgulloso.",
                "Você perde mas faz um discurso do qual se orgulha.",
              ),
              effects: { popularity: 2, confidence: 2, happiness: 1 },
            },
          ],
        },
        {
          label: L("Support a friend", "Apoyar a un amigo", "Apoiar um amigo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "{first} wins and thanks you publicly.",
                "{first} gana y te agradece en público.",
                "{first} vence e agradece publicamente.",
              ),
              effects: { friend: 55, popularity: 3, happiness: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_part_time_save",
      cat: "teen",
      tag: "Money",
      icon: "emoji/1f4b5.png",
      age: [15, 17],
      weight: 3,
      cooldown: 10,
      npc: "none",
      title: L("First Paycheck", "Primer sueldo", "Primeiro salário"),
      text: L(
        "Your first paycheck is smaller than you dreamed and bigger than nothing.",
        "Tu primer sueldo es más pequeño de lo que soñaste y más grande que nada.",
        "Seu primeiro salário é menor do que você sonhou e maior que nada.",
      ),
      choices: [
        {
          label: L("Save most of it", "Ahorrar la mayor parte", "Guardar a maior parte"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The pile grows and so does your patience.",
                "La pila crece y también tu paciencia.",
                "A pilha cresce e sua paciência também.",
              ),
              effects: { money: 120, smarts: 2, confidence: 2 },
            },
          ],
        },
        {
          label: L("Spend it now", "Gastarlo ahora", "Gastar agora"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "New shoes, new games, empty account.",
                "Zapatos nuevos, juegos nuevos, cuenta vacía.",
                "Sapatos novos, jogos novos, conta vazia.",
              ),
              effects: { happiness: 4, smarts: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "teen_band_battle",
      cat: "teen",
      tag: "Social",
      icon: "emoji/1f3b8.png",
      age: [14, 17],
      weight: 3,
      cooldown: 12,
      npc: "classmate",
      title: L("Battle of the Bands", "Batalla de bandas", "Batalha de bandas"),
      text: L(
        "The school is hosting a battle of the bands and the sign-up closes today.",
        "La escuela organiza una batalla de bandas y la inscripción cierra hoy.",
        "A escola organiza uma batalha de bandas e as inscrições fecham hoje.",
      ),
      choices: [
        {
          label: L("Perform", "Presentarte", "Apresentar-se"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "The crowd chants your band name.",
                "La multitud corea el nombre de tu banda.",
                "A multidão canta o nome da sua banda.",
              ),
              effects: { popularity: 5, confidence: 4, fame: 2, happiness: 4 },
            },
            {
              weight: 0.5,
              text: L(
                "Your amp dies mid-song.",
                "Tu amplificador muere a mitad de la canción.",
                "Seu amplificador morre no meio da música.",
              ),
              effects: { popularity: 1, stress: 4, happiness: -2 },
            },
          ],
        },
        {
          label: L("Watch from the crowd", "Ver desde el público", "Assistir da plateia"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You study the bands and take notes.",
                "Estudias a las bandas y tomas notas.",
                "Você estuda as bandas e toma notas.",
              ),
              effects: { smarts: 2, happiness: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "young_grad_school",
      cat: "young",
      tag: "Work",
      icon: "emoji/1f393.png",
      age: [21, 25],
      weight: 2,
      cooldown: 20,
      npc: "none",
      title: L("Graduate School", "Posgrado", "Pós-graduação"),
      text: L(
        "A graduate program could sharpen your path, but the deadline is close.",
        "Un posgrado podría afinar tu camino, pero la fecha límite está cerca.",
        "Uma pós-graduação poderia afiar seu caminho, mas o prazo está perto.",
      ),
      choices: [
        {
          label: L("Apply", "Aplicar", "Aplicar"),
          outcomes: [
            {
              weight: 0.55,
              text: L(
                "You get in and the path sharpens.",
                "Te aceptan y el camino se afina.",
                "Você é aceito e o caminho se afia.",
              ),
              effects: { smarts: 4, confidence: 3, happiness: 3, money: -200 },
            },
            {
              weight: 0.45,
              text: L(
                "The rejection stings.",
                "El rechazo escuece.",
                "A rejeição dói.",
              ),
              effects: { happiness: -3, stress: 3 },
            },
          ],
        },
        {
          label: L("Start working", "Empezar a trabajar", "Começar a trabalhar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You learn on the job and start earning.",
                "Aprendes en el trabajo y empiezas a ganar.",
                "Você aprende no trabalho e começa a ganhar.",
              ),
              effects: { perf: 4, money: 150, confidence: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "young_long_distance",
      cat: "young",
      tag: "Love",
      icon: "emoji/1f4f1.png",
      age: [18, 25],
      weight: 3,
      cooldown: 10,
      npc: "lover",
      title: L("Long Distance", "Larga distancia", "Longa distância"),
      text: L(
        "{first} gets a life-changing offer in another city.",
        "{first} recibe una oferta que le cambia la vida en otra ciudad.",
        "{first} recebe uma proposta que muda a vida em outra cidade.",
      ),
      choices: [
        {
          label: L("Try long distance", "Intentar la distancia", "Tentar à distância"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "The calls keep it alive for now.",
                "Las llamadas lo mantienen vivo por ahora.",
                "As ligações mantêm tudo vivo por enquanto.",
              ),
              effects: { relationship: 4, happiness: 2, stress: 2 },
            },
            {
              weight: 0.5,
              text: L(
                "The distance wears it down.",
                "La distancia lo desgasta.",
                "A distância desgasta.",
              ),
              effects: { relationship: -6, happiness: -4, stress: 3 },
            },
          ],
        },
        {
          label: L("End it kindly", "Terminar con cariño", "Terminar com carinho"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You part without a fight, which is its own kind of win.",
                "Se separan sin pelear, que es una victoria aparte.",
                "Vocês se separam sem briga, o que é uma vitória à parte.",
              ),
              effects: { happiness: -2, confidence: 2, stress: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "young_credit_score",
      cat: "young",
      tag: "Money",
      icon: "emoji/1f4c8.png",
      age: [20, 25],
      weight: 3,
      cooldown: 10,
      npc: "none",
      title: L("Credit Check", "Revisar el crédito", "Checar o crédito"),
      text: L(
        "You finally look up your credit score and the number is a surprise.",
        "Por fin revisas tu puntaje de crédito y el número es una sorpresa.",
        "Você finalmente consulta seu score de crédito e o número é uma surpresa.",
      ),
      choices: [
        {
          label: L("Check and fix it", "Revisarlo y arreglarlo", "Verificar e corrigir"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You catch an error and your score climbs.",
                "Detectas un error y tu puntaje sube.",
                "Você encontra um erro e seu score sobe.",
              ),
              effects: { money: 60, smarts: 2, confidence: 2 },
            },
          ],
        },
        {
          label: L("Ignore it", "Ignorarlo", "Ignorar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You find out the hard way at a car lot.",
                "Lo descubres por las malas en un lote de autos.",
                "Você descobre da pior forma numa loja de carros.",
              ),
              effects: { money: -80, stress: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_overtime",
      cat: "adult",
      tag: "Work",
      icon: "emoji/1f4bc.png",
      age: [26, 45],
      weight: 4,
      cooldown: 6,
      npc: "boss",
      title: L("Overtime", "Horas extra", "Hora extra"),
      text: L(
        "{first} asks if you can stay late for the third night this week.",
        "{first} pregunta si puedes quedarte hasta tarde por tercera noche esta semana.",
        "{first} pergunta se você pode ficar até tarde pela terceira noite nesta semana.",
      ),
      choices: [
        {
          label: L("Take the hours", "Aceptar las horas", "Aceitar as horas"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The paycheck grows and so does your exhaustion.",
                "El sueldo crece y también tu agotamiento.",
                "O salário cresce e seu cansaço também.",
              ),
              effects: { money: 250, perf: 4, stress: 5, health: -3 },
            },
          ],
        },
        {
          label: L("Decline", "Rechazar", "Recusar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "{first} nods, not pleased.",
                "{first} asiente, sin estar contento.",
                "{first} acena, sem ficar contente.",
              ),
              effects: { relationship: -2, stress: -1, happiness: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_anniversary",
      cat: "adult",
      tag: "Love",
      icon: "emoji/1f48d.png",
      age: [26, 45],
      weight: 3,
      cooldown: 8,
      npc: "lover",
      title: L("Anniversary", "Aniversario", "Aniversário"),
      text: L(
        "The date sneaks up on you and {first} has been dropping hints.",
        "La fecha se te viene encima y {first} ha estado dejando pistas.",
        "A data chega de surpresa e {first} vem dando dicas.",
      ),
      choices: [
        {
          label: L("Plan something", "Planear algo", "Planejar algo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The night reminds you why you chose each other.",
                "La noche te recuerda por qué se eligieron.",
                "A noite lembra por que vocês se escolheram.",
              ),
              effects: { relationship: 6, happiness: 5, money: -100 },
            },
          ],
        },
        {
          label: L("Forget", "Olvidarlo", "Esquecer"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "You recover with a rushed reservation.",
                "Lo salvas con una reserva apresurada.",
                "Você salva com uma reserva apressada.",
              ),
              effects: { relationship: 1, stress: 2 },
            },
            {
              weight: 0.5,
              text: L(
                "{first} eats dinner in silence.",
                "{first} cena en silencio.",
                "{first} janta em silêncio.",
              ),
              effects: { relationship: -5, happiness: -3 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_car_upgrade",
      cat: "adult",
      tag: "Money",
      icon: "emoji/1f697.png",
      age: [26, 45],
      weight: 3,
      cooldown: 15,
      npc: "none",
      title: L("New Wheels", "Coche nuevo", "Carro novo"),
      text: L(
        "The dealership has a sale and your old car has one more rattle.",
        "El concesionario tiene una oferta y tu coche viejo tiene un crujido más.",
        "A concessionária está com promoção e seu carro velho tem mais um barulho.",
      ),
      choices: [
        {
          label: L("Buy the newer car", "Comprar el coche nuevo", "Comprar o carro novo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The payments are real but the drive is smooth.",
                "Los pagos son reales pero la conducción es suave.",
                "As parcelas são reais mas a direção é suave.",
              ),
              effects: { money: -1500, happiness: 4, confidence: 2 },
            },
          ],
        },
        {
          label: L("Keep the old one", "Quedarte el viejo", "Ficar com o velho"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "It rattles but it runs.",
                "Cruje pero funciona.",
                "Faz barulho mas roda.",
              ),
              effects: { stress: 1, smarts: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_health_family_history",
      cat: "adult",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [26, 45],
      weight: 3,
      cooldown: 12,
      npc: "parent",
      title: L("Family History", "Historial familiar", "Histórico familiar"),
      text: L(
        "{first} mentions a condition that runs in the family and suggests you get checked.",
        "{first} menciona una condición que se repite en la familia y sugiere que te revises.",
        "{first} menciona uma condição que passa de geração em geração e sugere que você se examine.",
      ),
      choices: [
        {
          label: L("Get tested", "Hacerte las pruebas", "Fazer os exames"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "The results are clear and you relax.",
                "Los resultados son claros y te relajas.",
                "Os resultados estão limpos e você relaxa.",
              ),
              effects: { health: 3, stress: -3, happiness: 2 },
            },
            {
              weight: 0.4,
              text: L(
                "They find something to monitor.",
                "Encuentran algo que monitorear.",
                "Eles encontram algo para monitorar.",
              ),
              effects: {
                health: -2,
                stress: 3,
                condition: {
                  id: "x_monitor",
                  years: 2,
                  annual: { health: -1 },
                  yearText: L(
                    "You keep an eye on it.",
                    "Lo vigilas de cerca.",
                    "Você fica de olho nisso.",
                  ),
                  endText: L(
                    "It stays stable.",
                    "Se mantiene estable.",
                    "Continua estável.",
                  ),
                },
              },
            },
          ],
        },
        {
          label: L("Skip it", "Saltártelo", "Pular"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The worry sits in the back of your mind.",
                "La preocupación se queda en el fondo de tu mente.",
                "A preocupação fica no fundo da sua mente.",
              ),
              effects: { stress: 3, health: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_volunteer_coach",
      cat: "adult",
      tag: "Social",
      icon: "emoji/1f3c8.png",
      age: [26, 45],
      weight: 3,
      cooldown: 10,
      npc: "child",
      title: L("Coach", "Entrenador", "Técnico"),
      text: L(
        "Your child's team needs a volunteer coach and the season starts Saturday.",
        "El equipo de tu hijo necesita un entrenador voluntario y la temporada empieza el sábado.",
        "O time do seu filho precisa de um técnico voluntário e a temporada começa no sábado.",
      ),
      choices: [
        {
          label: L("Coach the team", "Entrenar al equipo", "Treinar o time"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The kids improve and so does your patience.",
                "Los niños mejoran y también tu paciencia.",
                "As crianças melhoram e sua paciência também.",
              ),
              effects: { relationship: 4, happiness: 4, stress: 2, confidence: 2 },
            },
          ],
        },
        {
          label: L("Just watch", "Solo mirar", "Só assistir"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You cheer from the stands.",
                "Gritas desde las gradas.",
                "Você torce da arquibancada.",
              ),
              effects: { relationship: 2, happiness: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_retirement_plan",
      cat: "middle",
      tag: "Money",
      icon: "emoji/1f4e6.png",
      age: [46, 64],
      weight: 3,
      cooldown: 10,
      npc: "none",
      title: L("Retirement Math", "Las cuentas del retiro", "As contas da aposentadoria"),
      text: L(
        "You run the retirement numbers and the calculator feels personal.",
        "Haces las cuentas del retiro y la calculadora se siente personal.",
        "Você faz as contas da aposentadoria e a calculadora parece pessoal.",
      ),
      choices: [
        {
          label: L("Max out savings", "Maximizar el ahorro", "Maximizar a poupança"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The numbers start to look survivable.",
                "Los números empiezan a parecer sobrevivibles.",
                "Os números começam a parecer sobrevivíveis.",
              ),
              effects: { money: 400, smarts: 2, stress: -2 },
            },
          ],
        },
        {
          label: L("Spend on now", "Gastar en el presente", "Gastar no presente"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You enjoy the present and worry later.",
                "Disfrutas el presente y te preocupas después.",
                "Você aproveita o presente e se preocupa depois.",
              ),
              effects: { happiness: 4, money: -300, stress: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_kid_wedding",
      cat: "middle",
      tag: "Family",
      icon: "emoji/1f48d.png",
      age: [46, 64],
      weight: 2,
      cooldown: 30,
      npc: "child",
      title: L("The Wedding", "La boda", "O casamento"),
      text: L(
        "Your child is getting married and the guest list is longer than the budget.",
        "Tu hijo se casa y la lista de invitados es más larga que el presupuesto.",
        "Seu filho vai se casar e a lista de convidados é maior que o orçamento.",
      ),
      choices: [
        {
          label: L("Pay for it", "Pagarla", "Pagar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The day is beautiful and the bill is enormous.",
                "El día es hermoso y la factura es enorme.",
                "O dia é lindo e a conta é enorme.",
              ),
              effects: { money: -2000, relationship: 6, happiness: 5 },
            },
          ],
        },
        {
          label: L("Help with the rest", "Ayudar con el resto", "Ajudar com o resto"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You cover the small things and stay sane.",
                "Cubres las cosas pequeñas y mantienes la cordura.",
                "Você cobre as coisas pequenas e mantém a sanidade.",
              ),
              effects: { money: -300, relationship: 4, happiness: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_hobby_revival",
      cat: "middle",
      tag: "Life",
      icon: "emoji/1f3b5.png",
      age: [46, 64],
      weight: 2,
      cooldown: 10,
      npc: "none",
      title: L("The Old Hobby", "El viejo pasatiempo", "O velho hobby"),
      text: L(
        "An old instrument is gathering dust in the closet.",
        "Un instrumento viejo junta polvo en el armario.",
        "Um instrumento antigo junta poeira no armário.",
      ),
      choices: [
        {
          label: L("Restart it", "Retomarlo", "Retomar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The old joy comes back quickly.",
                "La alegría de antes vuelve rápido.",
                "A alegria antiga volta rápido.",
              ),
              effects: { happiness: 5, stress: -3, confidence: 2 },
            },
          ],
        },
        {
          label: L("Leave it in the past", "Dejarlo en el pasado", "Deixar no passado"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You wonder what might have been.",
                "Te preguntas qué pudo haber sido.",
                "Você se pergunta o que poderia ter sido.",
              ),
              effects: { happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_health_screening",
      cat: "middle",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [46, 64],
      weight: 3,
      cooldown: 6,
      npc: "none",
      title: L("The Screening", "El examen preventivo", "O exame preventivo"),
      text: L(
        "A screening appointment arrives in the mail and the prep instructions are grim.",
        "Llega por correo una cita de examen preventivo y las instrucciones son horribles.",
        "Chega pelo correio uma consulta de exame preventivo e as instruções são horríveis.",
      ),
      choices: [
        {
          label: L("Go", "Ir", "Ir"),
          outcomes: [
            {
              weight: 0.65,
              text: L(
                "All clear, and you feel lighter.",
                "Todo despejado, y te sientes más ligero.",
                "Tudo limpo, e você se sente mais leve.",
              ),
              effects: { health: 3, stress: -3, happiness: 2 },
            },
            {
              weight: 0.35,
              text: L(
                "They schedule a follow-up.",
                "Programan una revisión.",
                "Eles agendam um retorno.",
              ),
              effects: { stress: 3, health: -1 },
            },
          ],
        },
        {
          label: L("Put it off", "Posponerlo", "Adiar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You add it to next year's list.",
                "Lo agregas a la lista del próximo año.",
                "Você adiciona à lista do ano que vem.",
              ),
              effects: { stress: 2, health: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_sibling_reunion",
      cat: "middle",
      tag: "Family",
      icon: "emoji/1f46e.png",
      age: [46, 64],
      weight: 2,
      cooldown: 12,
      npc: "sibling",
      title: L("The Rift", "La grieta", "A fissura"),
      text: L(
        "You and {first} have not spoken since the argument at the holidays.",
        "Tú y {first} no se hablan desde la discusión en las fiestas.",
        "Você e {first} não se falam desde a discussão nas festas.",
      ),
      choices: [
        {
          label: L("Reach out", "Acercarte", "Procurar"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You talk for hours and the rift closes a little.",
                "Hablan por horas y la grieta se cierra un poco.",
                "Vocês conversam por horas e a fissura se fecha um pouco.",
              ),
              effects: { relationship: 5, happiness: 4, stress: -2 },
            },
            {
              weight: 0.4,
              text: L(
                "The old argument comes back.",
                "La vieja discusión vuelve.",
                "A velha discussão volta.",
              ),
              effects: { relationship: -3, stress: 3 },
            },
          ],
        },
        {
          label: L("Wait for them", "Esperar a que ellos lo hagan", "Esperar por eles"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The phone stays quiet.",
                "El teléfono sigue callado.",
                "O telefone continua quieto.",
              ),
              effects: { happiness: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_tech_help",
      cat: "senior",
      tag: "Social",
      icon: "emoji/1f4f1.png",
      age: [65, 100],
      weight: 3,
      cooldown: 8,
      npc: "grandchild",
      title: L("The New Phone", "El teléfono nuevo", "O celular novo"),
      text: L(
        "{first} gives you a new phone and the screen is all icons.",
        "{first} te regala un teléfono nuevo y la pantalla es puro ícono.",
        "{first} te dá um celular novo e a tela é só ícones.",
      ),
      choices: [
        {
          label: L("Ask for help", "Pedir ayuda", "Pedir ajuda"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "They set it up and teach you the basics.",
                "Lo configuran y te enseñan lo básico.",
                "Eles configuram e ensinam o básico.",
              ),
              effects: { smarts: 2, happiness: 4, relationship: 3 },
            },
          ],
        },
        {
          label: L("Refuse", "Rechazarlo", "Recusar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The device sits in a drawer.",
                "El aparato se queda en un cajón.",
                "O aparelho fica numa gaveta.",
              ),
              effects: { happiness: -1, smarts: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_doctor_visit",
      cat: "senior",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [65, 100],
      weight: 3,
      cooldown: 4,
      npc: "none",
      title: L("The Doctor", "El médico", "O médico"),
      text: L(
        "A nagging ache has turned into a conversation you keep postponing.",
        "Un dolor persistente se ha vuelto una conversación que sigues posponiendo.",
        "Uma dor persistente virou uma conversa que você vive adiando.",
      ),
      choices: [
        {
          label: L("Go", "Ir", "Ir"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "The doctor adjusts your meds and you feel steadier.",
                "El médico ajusta tus medicinas y te sientes más estable.",
                "O médico ajusta seus remédios e você se sente mais estável.",
              ),
              effects: { health: 4, happiness: 2, stress: -2 },
            },
            {
              weight: 0.3,
              text: L(
                "The news is not what you hoped.",
                "La noticia no es lo que esperabas.",
                "A notícia não é o que você esperava.",
              ),
              effects: { health: -3, stress: 4, happiness: -2 },
            },
          ],
        },
        {
          label: L("Reschedule", "Reprogramar", "Remarcar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You stay home and the ache lingers.",
                "Te quedas en casa y el dolor persiste.",
                "Você fica em casa e a dor persiste.",
              ),
              effects: { health: -2, stress: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_old_photos",
      cat: "senior",
      tag: "Family",
      icon: "emoji/1f4fa.png",
      age: [65, 100],
      weight: 2,
      cooldown: 10,
      npc: "none",
      title: L("The Photo Box", "La caja de fotos", "A caixa de fotos"),
      text: L(
        "A box of old photos has been waiting in the closet for years.",
        "Una caja de fotos viejas lleva años esperando en el armario.",
        "Uma caixa de fotos antigas espera há anos no armário.",
      ),
      choices: [
        {
          label: L("Organize them", "Organizarlas", "Organizar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The albums become a gift for the family.",
                "Los álbumes se convierten en un regalo para la familia.",
                "Os álbuns viram um presente para a família.",
              ),
              effects: { happiness: 4, relationship: 3, stress: -2 },
            },
          ],
        },
        {
          label: L("Throw the box out", "Tirar la caja", "Jogar a caixa fora"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You feel lighter and a little lost.",
                "Te sientes más ligero y un poco perdido.",
                "Você se sente mais leve e um pouco perdido.",
              ),
              effects: { happiness: -1, stress: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_neighbor_help",
      cat: "senior",
      tag: "Social",
      icon: "emoji/1f3e0.png",
      age: [65, 100],
      weight: 3,
      cooldown: 6,
      npc: "anyone",
      title: L("A Knock", "Un toque a la puerta", "Uma batida"),
      text: L(
        "{first} knocks to ask for help carrying groceries up the steps.",
        "{first} toca para pedir ayuda subiendo las compras por las escaleras.",
        "{first} bate para pedir ajuda para subir as compras pelas escadas.",
      ),
      choices: [
        {
          label: L("Help them", "Ayudarles", "Ajudar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "A small favor becomes a friendship.",
                "Un pequeño favor se convierte en amistad.",
                "Um pequeno favor vira amizade.",
              ),
              effects: { friend: 50, happiness: 4, relationship: 2 },
            },
          ],
        },
        {
          label: L("Stay inside", "Quedarte dentro", "Ficar dentro"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The knock fades and so does the chance.",
                "El toque se desvanece y también la oportunidad.",
                "A batida some e a chance também.",
              ),
              effects: { happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_legacy_gift",
      cat: "senior",
      tag: "Money",
      icon: "emoji/1f381.png",
      age: [65, 100],
      weight: 2,
      cooldown: 20,
      npc: "child",
      title: L("A Gift Now", "Un regalo ahora", "Um presente agora"),
      text: L(
        "You could keep the money or help {first} with a dream that needs a push.",
        "Podrías guardar el dinero o ayudar a {first} con un sueño que necesita un empujón.",
        "Você poderia guardar o dinheiro ou ajudar {first} com um sonho que precisa de um empurrão.",
      ),
      choices: [
        {
          label: L("Give it now", "Darlo ahora", "Dar agora"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You watch their face light up and it is worth it.",
                "Ves su cara iluminarse y vale la pena.",
                "Você vê o rosto deles se iluminar e vale a pena.",
              ),
              effects: { money: -500, relationship: 6, happiness: 6 },
            },
          ],
        },
        {
          label: L("Save it for later", "Guardarlo para después", "Guardar para depois"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The will stays tidy and the moment passes.",
                "El testamento queda en orden y el momento pasa.",
                "O testamento fica em ordem e o momento passa.",
              ),
              effects: { happiness: 1 },
            },
          ],
        },
      ],
    },
  );
})();
