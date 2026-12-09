/*! Everlife Events — young adult, adult, middle age, senior, and chained follow-ups. */
(function () {
  "use strict";
  const L = (en, es, pt) => ({ en: en, es: es, pt: pt });
  const P = (window.EVERLIFE_EVENTS = window.EVERLIFE_EVENTS || []);

  P.push(
    /* ---------------- Young adult (18–25) ---------------- */
    {
      id: "young_college_party",
      cat: "young",
      tag: "Social",
      icon: "emoji/1f37a.png",
      age: [18, 22],
      weight: 5,
      cooldown: 5,
      npc: "friend",
      title: L("Campus Party", "Fiesta en el campus", "Festa no campus"),
      text: L(
        "{first} drags you to a party the night before your biggest exam.",
        "{first} te arrastra a una fiesta la noche antes de tu examen más importante.",
        "{first} arrasta você para uma festa na noite antes da sua prova mais importante.",
      ),
      choices: [
        {
          label: L("Go out", "Salir", "Sair"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "You make memories and somehow pass the exam on adrenaline.",
                "Creas recuerdos y de algún modo apruebas el examen con adrenalina.",
                "Você cria memórias e de algum modo passa na prova na base da adrenalina.",
              ),
              effects: { happiness: 7, relationship: 4, grades: -2, health: -2 },
            },
            {
              weight: 0.4,
              text: L(
                "You oversleep and miss the exam entirely.",
                "Te quedas dormido y faltas al examen por completo.",
                "Você dorme demais e perde a prova completamente.",
              ),
              effects: { happiness: 3, grades: -8, stress: 6 },
            },
          ],
        },
        {
          label: L("Stay and study", "Quedarte a estudiar", "Ficar e estudar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You ace the exam and {first} sends you photos from the party.",
                "Apruebas el examen y {first} te manda fotos de la fiesta.",
                "Você arrasa na prova e {first} manda fotos da festa.",
              ),
              effects: { grades: 6, smarts: 3, relationship: -2, happiness: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "young_internship",
      cat: "young",
      tag: "Work",
      icon: "emoji/1f4bc.png",
      age: [18, 25],
      weight: 4,
      cooldown: 8,
      npc: "none",
      title: L("Internship Offer", "Oferta de prácticas", "Oferta de estágio"),
      text: L(
        "A company offers you an unpaid internship that could open doors.",
        "Una empresa te ofrece unas prácticas sin paga que podrían abrir puertas.",
        "Uma empresa oferece um estágio não remunerado que pode abrir portas.",
      ),
      choices: [
        {
          label: L("Take the internship", "Aceptar las prácticas", "Aceitar o estágio"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You learn more in three months than in a year of classes.",
                "Aprendes más en tres meses que en un año de clases.",
                "Você aprende mais em três meses do que em um ano de aulas.",
              ),
              effects: { smarts: 7, stress: 5, happiness: 2, setFlags: { interned: true } },
            },
          ],
        },
        {
          label: L("Hold out for pay", "Esperar a que paguen", "Esperar por pagamento"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep your free time and your savings, but the opportunity passes.",
                "Conservas tu tiempo libre y tus ahorros, pero la oportunidad pasa.",
                "Você mantém seu tempo livre e suas economias, mas a oportunidade passa.",
              ),
              effects: { happiness: 2, money: 200, setFlags: { skipped_internship: true } },
            },
          ],
        },
      ],
    },
    {
      id: "young_first_apartment",
      cat: "young",
      tag: "Life",
      icon: "emoji/1f3e0.png",
      age: [18, 25],
      weight: 5,
      cooldown: 20,
      once: true,
      npc: "none",
      title: L("First Apartment", "Primer departamento", "Primeiro apartamento"),
      text: L(
        "You find a tiny apartment you can almost afford. Moving out means real bills.",
        "Encuentras un departamento diminuto que casi puedes pagar. Mudarte significa cuentas reales.",
        "Você encontra um apartamento minúsculo que quase pode pagar. Sair significa contas de verdade.",
      ),
      choices: [
        {
          label: L("Sign the lease", "Firmar el contrato", "Assinar o contrato"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You eat instant noodles for a month, but the place is yours.",
                "Comes fideos instantáneos un mes, pero el lugar es tuyo.",
                "Você come miojo por um mês, mas o lugar é seu.",
              ),
              effects: { money: -1200, happiness: 8, confidence: 4, stress: 4, setFlags: { independent: true } },
            },
          ],
        },
        {
          label: L("Stay with family", "Quedarte con tu familia", "Ficar com a família"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You save money and avoid the stress, but you feel stuck.",
                "Ahorras dinero y evitas el estrés, pero te sientes estancado.",
                "Você economiza e evita o estresse, mas se sente preso.",
              ),
              effects: { money: 400, happiness: -3, confidence: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "young_roommate_conflict",
      cat: "young",
      tag: "Social",
      icon: "emoji/1f4a5.png",
      age: [18, 25],
      weight: 4,
      cooldown: 4,
      npc: "friend",
      title: L("Roommate Trouble", "Problemas de compañero", "Problema de colega de casa"),
      text: L(
        "{first} keeps leaving dirty dishes everywhere and eating your food.",
        "{first} deja platos sucios por todas partes y se come tu comida.",
        "{first} deixa pratos sujos por todo lado e come sua comida.",
      ),
      choices: [
        {
          label: L("Talk it out", "Hablar claro", "Conversar"),
          outcomes: [
            {
              weight: 0.65,
              text: L(
                "It's awkward for a day, then {first} actually starts cleaning up.",
                "Es incómodo un día, pero {first} de verdad empieza a limpiar.",
                "Fica estranho por um dia, mas {first} começa a limpar de verdade.",
              ),
              effects: { relationship: 6, happiness: 4, stress: -2 },
            },
            {
              weight: 0.35,
              text: L(
                "They take it personally and the apartment gets colder.",
                "Se lo toma a pecho y el ambiente se vuelve frío.",
                "Ele leva para o pessoal e o clima no apartamento esfria.",
              ),
              effects: { relationship: -8, stress: 4, happiness: -3 },
            },
          ],
        },
        {
          label: L("Suffer in silence", "Sufrir en silencio", "Sofrer em silêncio"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You clean everything yourself and quietly start resenting {him}.",
                "Limpias todo tú mismo y empiezas a resentir a {him} en silencio.",
                "Você limpa tudo sozinho e começa a ressentir {him} em silêncio.",
              ),
              effects: { happiness: -4, stress: 5, relationship: -3 },
            },
          ],
        },
      ],
    },
    {
      id: "young_credit_card",
      cat: "young",
      tag: "Money",
      icon: "emoji/1f4b0.png",
      age: [18, 25],
      weight: 4,
      cooldown: 15,
      npc: "none",
      boost: (c) => (c.money < 3000 ? 1.6 : 0.7),
      title: L("First Credit Card", "Primera tarjeta de crédito", "Primeiro cartão de crédito"),
      text: L(
        "A letter arrives: you're pre-approved for a credit card with a shiny limit.",
        "Llega una carta: estás preaprobado para una tarjeta de crédito con un límite brillante.",
        "Chega uma carta: você foi pré-aprovado para um cartão de crédito com um limite atraente.",
      ),
      choices: [
        {
          label: L("Activate it", "Activarla", "Ativar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You buy things you don't need, and the minimum payments start piling up.",
                "Compras cosas que no necesitas y los pagos mínimos empiezan a acumularse.",
                "Você compra coisas de que não precisa e os pagamentos mínimos começam a se acumular.",
              ),
              effects: {
                money: 600,
                happiness: 3,
                stress: 4,
                setFlags: { credit: true },
                condition: {
                  id: "credit_debt",
                  years: 2,
                  annual: { stress: 2, happiness: -1 },
                  yearText: L(
                    "The credit card bill follows you around.",
                    "La factura de la tarjeta te persigue.",
                    "A fatura do cartão te persegue.",
                  ),
                  endText: L(
                    "You finally pay off the credit card.",
                    "Por fin pagas la tarjeta de crédito.",
                    "Você finalmente quita o cartão de crédito.",
                  ),
                },
              },
              follow: { id: "young_credit_debt_followup", after: 1 },
            },
          ],
        },
        {
          label: L("Shred the offer", "Romper la oferta", "Rasgar a oferta"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You stick to cash and sleep a little easier.",
                "Te quedas con el efectivo y duermes un poco mejor.",
                "Você fica no dinheiro em espécie e dorme um pouco melhor.",
              ),
              effects: { smarts: 3, stress: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "young_credit_debt_followup",
      cat: "followup",
      tag: "Money",
      icon: "emoji/1f4c8.png",
      age: [18, 32],
      weight: 1,
      cooldown: 99,
      once: true,
      npc: "none",
      title: L("Debt Collector", "Cobrador de deudas", "Cobrador de dívidas"),
      text: L(
        "The credit card company calls. The balance has grown faster than you expected.",
        "La compañía de la tarjeta llama. El saldo ha crecido más rápido de lo que esperabas.",
        "A operadora do cartão liga. O saldo cresceu mais rápido do que você esperava.",
      ),
      choices: [
        {
          label: L("Pay it down", "Pagar la deuda", "Pagar a dívida"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You tighten your belt for a few months and clear the balance.",
                "Te aprietas el cinturón unos meses y liquidas el saldo.",
                "Você aperta o cinto por alguns meses e quita o saldo.",
              ),
              effects: { money: -1500, stress: -6, smarts: 2, clearFlags: ["credit"] },
            },
          ],
        },
        {
          label: L("Ignore the calls", "Ignorar las llamadas", "Ignorar as ligações"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The calls keep coming and your credit score quietly dies.",
                "Las llamadas siguen llegando y tu puntaje de crédito muere en silencio.",
                "As ligações continuam e sua pontuação de crédito morre em silêncio.",
              ),
              effects: { stress: 6, happiness: -2, setFlags: { bad_credit: true } },
            },
          ],
        },
      ],
    },
    {
      id: "young_breakup",
      cat: "young",
      tag: "Love",
      icon: "emoji/1f494.png",
      age: [18, 25],
      weight: 4,
      cooldown: 6,
      npc: "lover",
      title: L("Relationship Crossroads", "Encrucijada de pareja", "Encruzilhada do relacionamento"),
      text: L(
        "{first} sits you down and says the spark is fading.",
        "{first} se sienta contigo y dice que la chispa se apaga.",
        "{first} senta com você e diz que a faísca está sumindo.",
      ),
      choices: [
        {
          label: L("Fight for it", "Luchar por la relación", "Lutar pela relação"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "You talk all night and decide to try again, for real this time.",
                "Hablan toda la noche y deciden intentarlo de nuevo, en serio esta vez.",
                "Vocês conversam a noite toda e decidem tentar de novo, de verdade desta vez.",
              ),
              effects: { relationship: 10, happiness: 5, confidence: 2 },
            },
            {
              weight: 0.5,
              text: L(
                "The talk only confirms it's over. You part as friends, barely.",
                "La charla solo confirma que terminó. Se separan como amigos, apenas.",
                "A conversa só confirma que acabou. Vocês se separam como amigos, quase.",
              ),
              effects: { happiness: -8, relationship: -5, stress: 6 },
            },
          ],
        },
        {
          label: L("Let it end", "Dejarlo terminar", "Deixar acabar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You cry, eat bad food, and slowly start to feel like yourself again.",
                "Lloras, comes mal y poco a poco vuelves a sentirte como tú.",
                "Você chora, come mal e aos poucos volta a se sentir você mesmo.",
              ),
              effects: { happiness: -5, health: -2, confidence: 2, relationship: -3 },
            },
          ],
        },
      ],
    },
    {
      id: "young_first_career",
      cat: "young",
      tag: "Work",
      icon: "emoji/1f4bc.png",
      age: [18, 25],
      weight: 4,
      cooldown: 10,
      npc: "none",
      when: (c) => !c.job && !c.partJob,
      title: L("First Real Job", "Primer trabajo real", "Primeiro emprego de verdade"),
      text: L(
        "A friend of the family says their company is hiring and will put in a good word.",
        "Un amigo de la familia dice que su empresa contrata y dará una buena recomendación.",
        "Um amigo da família diz que a empresa dele está contratando e vai dar uma boa indicação.",
      ),
      choices: [
        {
          label: L("Take the shot", "Aprovechar la oportunidad", "Aproveitar a chance"),
          outcomes: [
            {
              weight: 0.8,
              text: L(
                "You walk in nervous and walk out with a start date.",
                "Entras nervioso y sales con una fecha de inicio.",
                "Você entra nervoso e sai com uma data de início.",
              ),
              effects: { jobOffer: "fulltime", happiness: 6, confidence: 4 },
            },
            {
              weight: 0.2,
              text: L(
                "The position is already filled, but they promise to keep your resume.",
                "El puesto ya está ocupado, pero prometen guardar tu currículum.",
                "A vaga já foi preenchida, mas prometem guardar seu currículo.",
              ),
              effects: { happiness: -3, stress: 2 },
            },
          ],
        },
        {
          label: L("That's not my dream", "Ese no es mi sueño", "Esse não é meu sonho"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You hold out for something better and keep searching.",
                "Esperas algo mejor y sigues buscando.",
                "Você espera algo melhor e continua procurando.",
              ),
              effects: { confidence: 2, stress: 2, happiness: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "young_gym_phase",
      cat: "young",
      tag: "Life",
      icon: "emoji/1f4c8.png",
      age: [18, 25],
      weight: 4,
      cooldown: 8,
      npc: "none",
      title: L("Gym Phase", "Etapa de gimnasio", "Fase da academia"),
      text: L(
        "You buy a gym membership with grand plans and brand-new shoes.",
        "Compras una membresía de gimnasio con grandes planes y zapatos nuevos.",
        "Você compra uma academia com grandes planos e tênis novos.",
      ),
      choices: [
        {
          label: L("Actually go", "Ir de verdad", "Ir de verdade"),
          outcomes: [
            {
              weight: 0.6,
              text: L(
                "Three months later you're stronger, sleeping better, and calmer.",
                "Tres meses después estás más fuerte, duermes mejor y estás más tranquilo.",
                "Três meses depois você está mais forte, dorme melhor e fica mais calmo.",
              ),
              effects: { health: 8, looks: 5, confidence: 5, money: -120 },
            },
            {
              weight: 0.4,
              text: L(
                "You go twice, then the membership quietly renews itself.",
                "Vas dos veces, luego la membresía se renueva en silencio.",
                "Você vai duas vezes e a mensalidade se renova sozinha.",
              ),
              effects: { money: -200, happiness: -1, confidence: -1 },
            },
          ],
        },
        {
          label: L("Cancel it", "Cancelarla", "Cancelar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You get your money back but keep daydreaming about getting fit.",
                "Recuperas tu dinero pero sigues soñando con ponerte en forma.",
                "Você recupera o dinheiro mas continua sonhando em ficar em forma.",
              ),
              effects: { money: 60, happiness: -1 },
            },
          ],
        },
      ],
    },

    /* ---------------- Adult (26–45) ---------------- */
    {
      id: "adult_promotion",
      cat: "adult",
      tag: "Work",
      icon: "emoji/1f4c8.png",
      age: [26, 45],
      weight: 4,
      cooldown: 8,
      npc: "boss",
      boost: (c) => (c.job && (c.job.perf || 50) > 65 ? 2 : 0.6),
      title: L("Promotion Window", "Ventana de ascenso", "Janela de promoção"),
      text: L(
        "Your manager, {first}, hints that a promotion is opening up if you want it.",
        "Tu jefe, {first}, insinúa que se abre un ascenso si lo quieres.",
        "Seu chefe, {first}, insinua que uma promoção vai abrir se você quiser.",
      ),
      choices: [
        {
          label: L("Make your case", "Defender tu caso", "Defender seu caso"),
          outcomes: [
            {
              weight: 0.65,
              text: L(
                "You land the promotion and a raise that makes the late nights worth it.",
                "Consigues el ascenso y un aumento que hace que las noches largas valgan la pena.",
                "Você ganha a promoção e um aumento que faz as noites longas valerem a pena.",
              ),
              effects: { raise: 0.18, perf: 8, happiness: 7, confidence: 4, relationship: 3 },
            },
            {
              weight: 0.35,
              text: L(
                "They give it to someone else and tell you to be patient.",
                "Se lo dan a otra persona y te dicen que tengas paciencia.",
                "Eles dão para outra pessoa e dizem para você ter paciência.",
              ),
              effects: { happiness: -4, stress: 4, perf: -3 },
            },
          ],
        },
        {
          label: L("Stay under the radar", "Mantenerte discreto", "Ficar discreto"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep your workload steady and avoid the extra pressure.",
                "Mantienes tu carga de trabajo y evitas la presión extra.",
                "Você mantém sua carga de trabalho e evita a pressão extra.",
              ),
              effects: { stress: -3, happiness: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_marriage_pressure",
      cat: "adult",
      tag: "Love",
      icon: "emoji/1f48d.png",
      age: [26, 45],
      weight: 4,
      cooldown: 10,
      npc: "lover",
      title: L("Next Step", "Siguiente paso", "Próximo passo"),
      text: L(
        "{first} keeps bringing up marriage and wonders where this is going.",
        "{first} sigue sacando el tema del matrimonio y se pregunta hacia dónde va esto.",
        "{first} continua tocando no assunto casamento e pergunta para onde isso vai.",
      ),
      choices: [
        {
          label: L("Propose", "Proponer matrimonio", "Pedir em casamento"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "You plan something small and {first} says yes before you finish the sentence.",
                "Planeas algo pequeño y {first} dice que sí antes de que termines la frase.",
                "Você planeja algo pequeno e {first} diz sim antes de você terminar a frase.",
              ),
              effects: { happiness: 10, relationship: 8, confidence: 5, money: -800 },
            },
            {
              weight: 0.3,
              text: L(
                "You bring it up badly and start a fight about timing.",
                "Sacas el tema mal y empiezas una pelea sobre el momento.",
                "Você toca no assunto de forma ruim e começa uma briga sobre o momento.",
              ),
              effects: { happiness: -3, relationship: -6, stress: 4 },
            },
          ],
        },
        {
          label: L("Change the subject", "Cambiar de tema", "Mudar de assunto"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You dodge the question again, and {first} notices.",
                "Esquivas la pregunta otra vez, y {first} se da cuenta.",
                "Você desvia da pergunta de novo, e {first} percebe.",
              ),
              effects: { relationship: -4, stress: 3, happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_parenting",
      cat: "adult",
      tag: "Family",
      icon: "emoji/1f9d1.png",
      age: [26, 45],
      weight: 4,
      cooldown: 4,
      npc: "child",
      when: (c) => c.family.some((f) => f.kind === "child"),
      title: L("Parenting Moment", "Momento de crianza", "Momento de criação"),
      text: L(
        "Your child, {first}, asks why the sky is blue and then asks twelve more questions.",
        "Tu hijo, {first}, pregunta por qué el cielo es azul y luego hace doce preguntas más.",
        "Seu filho, {first}, pergunta por que o céu é azul e depois faz mais doze perguntas.",
      ),
      choices: [
        {
          label: L("Answer every question", "Responder cada pregunta", "Responder cada pergunta"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You spend the afternoon learning together, and {he} remembers it for years.",
                "Pasas la tarde aprendiendo juntos, y {he} lo recuerda por años.",
                "Você passa a tarde aprendendo juntos, e {he} lembra disso por anos.",
              ),
              effects: { relationship: 6, happiness: 5, smarts: 2 },
            },
          ],
        },
        {
          label: L("Say 'because I said so'", "Decir 'porque sí'", "Dizer 'porque sim'"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "The questions stop, but {first} looks a little deflated.",
                "Las preguntas paran, pero {first} se ve un poco desanimado.",
                "As perguntas param, mas {first} fica um pouco desanimado.",
              ),
              effects: { relationship: -2, happiness: 1, smarts: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_mortgage",
      cat: "adult",
      tag: "Money",
      icon: "emoji/1f3e0.png",
      age: [26, 45],
      weight: 4,
      cooldown: 20,
      once: true,
      npc: "none",
      title: L("Buy a Home", "Comprar una casa", "Comprar uma casa"),
      text: L(
        "The bank approves a mortgage. Ownership comes with a very long list of zeros.",
        "El banco aprueba una hipoteca. La propiedad viene con una lista muy larga de ceros.",
        "O banco aprova uma hipoteca. A propriedade vem com uma lista muito longa de zeros.",
      ),
      choices: [
        {
          label: L("Buy the house", "Comprar la casa", "Comprar a casa"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You get the keys, the debt, and a place that is finally yours.",
                "Recibes las llaves, la deuda y un lugar que por fin es tuyo.",
                "Você recebe as chaves, a dívida e um lugar que finalmente é seu.",
              ),
              effects: {
                money: -6000,
                happiness: 9,
                stress: 4,
                setFlags: { homeowner: true },
              },
              follow: { id: "adult_mortgage_followup", after: 1 },
            },
          ],
        },
        {
          label: L("Keep renting", "Seguir alquilando", "Continuar alugando"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep your flexibility and your savings, for now.",
                "Conservas tu flexibilidad y tus ahorros, por ahora.",
                "Você mantém sua flexibilidade e suas economias, por enquanto.",
              ),
              effects: { money: 500, stress: -2, happiness: -1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_mortgage_followup",
      cat: "followup",
      tag: "Money",
      icon: "emoji/1f3e6.png",
      age: [26, 50],
      weight: 1,
      cooldown: 99,
      once: true,
      npc: "none",
      title: L("Mortgage Payment", "Pago de hipoteca", "Pagamento da hipoteca"),
      text: L(
        "The first mortgage statement arrives and the number is bigger than you imagined.",
        "Llega el primer estado de cuenta de la hipoteca y el número es más grande de lo que imaginaste.",
        "Chega a primeira fatura da hipoteca e o número é maior do que você imaginava.",
      ),
      choices: [
        {
          label: L("Budget carefully", "Presupuestar con cuidado", "Orçar com cuidado"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You cut subscriptions and learn to cook. It works.",
                "Cortas suscripciones y aprendes a cocinar. Funciona.",
                "Você corta assinaturas e aprende a cozinhar. Funciona.",
              ),
              effects: { money: -800, stress: -3, smarts: 2 },
            },
          ],
        },
        {
          label: L("Borrow to cover it", "Pedir prestado para cubrirlo", "Pedir emprestado para cobrir"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You cover this month but owe more next month.",
                "Cubres este mes pero debes más el próximo.",
                "Você cobre este mês mas deve mais no próximo.",
              ),
              effects: { money: -300, stress: 5, happiness: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_layoff_rumor",
      cat: "adult",
      tag: "Work",
      icon: "emoji/1f4bc.png",
      age: [26, 45],
      weight: 4,
      cooldown: 6,
      npc: "coworker",
      boost: (c) => (c.job && (c.job.perf || 50) < 50 ? 2 : 1),
      title: L("Layoff Rumor", "Rumor de despidos", "Boato de demissão"),
      text: L(
        "{first} whispers that the company is planning cuts and your team is on the list.",
        "{first} susurra que la empresa planea recortes y tu equipo está en la lista.",
        "{first} sussurra que a empresa planeja cortes e sua equipe está na lista.",
      ),
      choices: [
        {
          label: L("Get ahead of it", "Adelantarte", "Se antecipar"),
          outcomes: [
            {
              weight: 0.65,
              text: L(
                "You update your resume and start networking. You feel prepared.",
                "Actualizas tu currículum y empiezas a hacer contactos. Te sientes preparado.",
                "Você atualiza o currículo e começa a fazer contatos. Sente-se preparado.",
              ),
              effects: { perf: 5, smarts: 3, stress: 2, setFlags: { prepared: true } },
            },
            {
              weight: 0.35,
              text: L(
                "You spend the week panicking and get nothing done.",
                "Pasas la semana entrando en pánico y no logras nada.",
                "Você passa a semana em pânico e não faz nada.",
              ),
              effects: { stress: 8, perf: -4, happiness: -3 },
            },
          ],
        },
        {
          label: L("Ignore the rumor", "Ignorar el rumor", "Ignorar o boato"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You keep your head down and hope the rumor is wrong.",
                "Sigues agachado y esperas que el rumor sea falso.",
                "Você mantém a cabeça baixa e torce para o boato estar errado.",
              ),
              effects: { stress: 4, perf: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_reunion",
      cat: "adult",
      tag: "Social",
      icon: "emoji/1f37f.png",
      age: [30, 45],
      weight: 4,
      cooldown: 12,
      npc: "friend",
      title: L("Old Friends", "Viejos amigos", "Velhos amigos"),
      text: L(
        "{first} invites you to a reunion with people you haven't seen in years.",
        "{first} te invita a una reunión con gente que no ves desde hace años.",
        "{first} convida você para um reencontro com pessoas que não vê há anos.",
      ),
      choices: [
        {
          label: L("Go", "Ir", "Ir"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "You laugh about old times and leave with plans to do it again.",
                "Se ríen de viejos tiempos y salen con planes de repetirlo.",
                "Vocês riem dos velhos tempos e saem com planos de repetir.",
              ),
              effects: { happiness: 7, relationship: 5, confidence: 2 },
            },
            {
              weight: 0.3,
              text: L(
                "Everyone seems more successful than you and you leave feeling small.",
                "Todos parecen más exitosos que tú y te vas sintiéndote pequeño.",
                "Todos parecem mais bem-sucedidos que você e você sai se sentindo pequeno.",
              ),
              effects: { happiness: -4, confidence: -3, stress: 3 },
            },
          ],
        },
        {
          label: L("Make an excuse", "Poner una excusa", "Dar uma desculpa"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You stay home, and the group chat goes quiet after that.",
                "Te quedas en casa, y el chat del grupo se calla después de eso.",
                "Você fica em casa, e o grupo do chat fica silencioso depois disso.",
              ),
              effects: { happiness: -2, relationship: -3 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_burnout",
      cat: "adult",
      tag: "Life",
      icon: "emoji/1f4c8.png",
      age: [26, 45],
      weight: 4,
      cooldown: 6,
      npc: "none",
      title: L("Burnout", "Agotamiento", "Esgotamento"),
      text: L(
        "You stare at your screen and realize you can't remember the last good night's sleep.",
        "Miras la pantalla y te das cuenta de que no recuerdas la última buena noche de sueño.",
        "Você encara a tela e percebe que não lembra da última boa noite de sono.",
      ),
      choices: [
        {
          label: L("Take real time off", "Tomarte un tiempo real", "Tirar um tempo de verdade"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You unplug for a week and come back feeling human again.",
                "Te desconectas una semana y vuelves sintiéndote humano otra vez.",
                "Você se desconecta por uma semana e volta se sentindo humano de novo.",
              ),
              effects: { stress: -12, health: 5, happiness: 5, perf: -2 },
            },
          ],
        },
        {
          label: L("Push through it", "Aguantar", "Empurrar com a barriga"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You drink more coffee and ignore the warning signs.",
                "Tomas más café e ignoras las señales de advertencia.",
                "Você toma mais café e ignora os sinais de alerta.",
              ),
              effects: { stress: 8, health: -5, perf: 2, happiness: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_side_business",
      cat: "adult",
      tag: "Money",
      icon: "emoji/1f4b0.png",
      age: [26, 45],
      weight: 3,
      cooldown: 15,
      npc: "none",
      title: L("Side Hustle", "Negocio extra", "Renda extra"),
      text: L(
        "You have an idea that could become a real side business, if you're willing to bet on it.",
        "Tienes una idea que podría ser un negocio extra real, si estás dispuesto a apostar por ella.",
        "Você tem uma ideia que pode virar um negócio paralelo de verdade, se estiver disposto a apostar.",
      ),
      choices: [
        {
          label: L("Invest your savings", "Invertir tus ahorros", "Investir suas economias"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "It takes off slowly, then you get your first real repeat customer.",
                "Despega despacio, luego consigues tu primer cliente fijo de verdad.",
                "Decola devagar, depois você conquista seu primeiro cliente fiel de verdade.",
              ),
              effects: { money: 1500, happiness: 6, confidence: 4, stress: 4, setFlags: { business: true } },
            },
            {
              weight: 0.5,
              text: L(
                "You pour money into it and learn an expensive lesson.",
                "Viertes dinero en ello y aprendes una lección cara.",
                "Você coloca dinheiro nisso e aprende uma lição cara.",
              ),
              effects: { money: -2000, stress: 7, happiness: -4, smarts: 3 },
            },
          ],
        },
        {
          label: L("Keep it as a hobby", "Dejarlo como pasatiempo", "Manter como hobby"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You enjoy it without the pressure and never find out if it would work.",
                "Lo disfrutas sin la presión y nunca descubres si funcionaría.",
                "Você curte sem pressão e nunca descobre se daria certo.",
              ),
              effects: { happiness: 3, stress: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_parent_illness",
      cat: "adult",
      tag: "Family",
      icon: "emoji/1f3e5.png",
      age: [26, 45],
      weight: 3,
      cooldown: 20,
      npc: "parent",
      title: L("Parent's Health", "Salud de tu padre", "Saúde do seu pai"),
      text: L(
        "Your {role}, {first}, calls and sounds weaker than usual.",
        "Tu {role}, {first}, llama y suena más débil de lo normal.",
        "Seu {role}, {first}, liga e parece mais fraco que o normal.",
      ),
      choices: [
        {
          label: L("Drop everything to help", "Dejarlo todo para ayudar", "Largar tudo para ajudar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You spend weeks driving to appointments, and {he} is grateful.",
                "Pasas semanas llevándolo a citas, y {he} está agradecido.",
                "Você passa semanas levando ele a consultas, e {he} é grato.",
              ),
              effects: {
                relationship: 8,
                happiness: 3,
                stress: 6,
                money: -400,
                condition: {
                  id: "parent_illness",
                  years: 2,
                  annual: { stress: 2, happiness: -1 },
                  yearText: L(
                    "You keep checking in on your parent's health.",
                    "Sigues pendiente de la salud de tu padre.",
                    "Você continua acompanhando a saúde do seu pai.",
                  ),
                  endText: L(
                    "Your parent recovers and the worry eases.",
                    "Tu padre se recupera y la preocupación disminuye.",
                    "Seu pai se recupera e a preocupação diminui.",
                  ),
                },
              },
              follow: { id: "adult_parent_illness_followup", after: 2 },
            },
          ],
        },
        {
          label: L("Send money instead", "Mandar dinero", "Mandar dinheiro"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You pay for the care but can't be there, and it weighs on you.",
                "Pagas el cuidado pero no puedes estar ahí, y te pesa.",
                "Você paga o tratamento mas não pode estar lá, e isso pesa.",
              ),
              effects: { money: -1500, relationship: 2, stress: 4, happiness: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "adult_parent_illness_followup",
      cat: "followup",
      tag: "Family",
      icon: "emoji/1f3e5.png",
      age: [26, 50],
      weight: 1,
      cooldown: 99,
      once: true,
      npc: "parent",
      title: L("Recovery", "Recuperación", "Recuperação"),
      text: L(
        "Your {role}, {first}, is finally back on {his} feet and wants to thank you.",
        "Tu {role}, {first}, por fin se recuperó y quiere agradecerte.",
        "Seu {role}, {first}, finalmente se recuperou e quer agradecer.",
      ),
      choices: [
        {
          label: L("Spend the day together", "Pasar el día juntos", "Passar o dia juntos"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You talk for hours and both leave lighter.",
                "Hablan durante horas y ambos se van más ligeros.",
                "Vocês conversam por horas e os dois saem mais leves.",
              ),
              effects: { happiness: 8, relationship: 8, stress: -5 },
            },
          ],
        },
        {
          label: L("Keep your distance", "Mantener distancia", "Manter distância"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You say you're busy. The relief is real, but so is the guilt.",
                "Dices que estás ocupado. El alivio es real, pero la culpa también.",
                "Você diz que está ocupado. O alívio é real, mas a culpa também.",
              ),
              effects: { relationship: -4, happiness: -1, stress: 2 },
            },
          ],
        },
      ],
    },

    /* ---------------- Middle age (46–64) ---------------- */
    {
      id: "mid_empty_nest",
      cat: "middle",
      tag: "Family",
      icon: "emoji/1f3e0.png",
      age: [46, 60],
      weight: 4,
      cooldown: 20,
      once: true,
      npc: "child",
      when: (c) => c.family.some((f) => f.kind === "child"),
      title: L("Empty Nest", "Nido vacío", "Ninho vazio"),
      text: L(
        "Your child, {first}, is moving out. The house is suddenly too quiet.",
        "Tu hijo, {first}, se muda. La casa de repente está demasiado silenciosa.",
        "Seu filho, {first}, está se mudando. A casa de repente fica quieta demais.",
      ),
      choices: [
        {
          label: L("Help them pack", "Ayudarlo a empacar", "Ajudar a fazer as malas"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You hold back tears and give {him} the good cookware.",
                "Contienes las lágrimas y le das a {him} las buenas ollas.",
                "Você segura as lágrimas e dá a ele as panelas boas.",
              ),
              effects: { relationship: 7, happiness: 2, stress: 2 },
            },
          ],
        },
        {
          label: L("Ask them to stay", "Pedirle que se quede", "Pedir para ficar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "{he} leaves anyway, and the goodbye feels unfinished.",
                "{he} se va igual, y la despedida se siente incompleta.",
                "{he} vai embora mesmo assim, e a despedida fica inacabada.",
              ),
              effects: { relationship: -3, happiness: -4, stress: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_health_scare",
      cat: "middle",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [46, 64],
      weight: 4,
      cooldown: 8,
      npc: "none",
      boost: (c) => (c.stats && c.stats.Health < 45 ? 2 : 0.8),
      title: L("Health Scare", "Susto de salud", "Susto de saúde"),
      text: L(
        "A routine checkup turns into a stack of tests and a doctor's serious face.",
        "Un chequeo de rutina se convierte en un montón de pruebas y la cara seria del médico.",
        "Um check-up de rotina vira uma pilha de exames e o rosto sério do médico.",
      ),
      choices: [
        {
          label: L("Follow the doctor's advice", "Seguir el consejo del médico", "Seguir o conselho do médico"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You change your habits. It's hard, but the numbers improve.",
                "Cambias tus hábitos. Es difícil, pero los números mejoran.",
                "Você muda seus hábitos. É difícil, mas os números melhoram.",
              ),
              effects: {
                health: 6,
                stress: -4,
                happiness: 2,
                condition: {
                  id: "fragile_health",
                  years: 2,
                  annual: { health: -2 },
                  yearText: L(
                    "You keep an eye on your health.",
                    "Sigues pendiente de tu salud.",
                    "Você continua de olho na sua saúde.",
                  ),
                  endText: L(
                    "Your health stabilizes.",
                    "Tu salud se estabiliza.",
                    "Sua saúde se estabiliza.",
                  ),
                },
              },
              follow: { id: "mid_health_followup", after: 1 },
            },
          ],
        },
        {
          label: L("Ignore it", "Ignorarlo", "Ignorar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You tell yourself it's nothing and bury the papers in a drawer.",
                "Te dices que no es nada y escondes los papeles en un cajón.",
                "Você diz a si mesmo que não é nada e esconde os papéis numa gaveta.",
              ),
              effects: { health: -6, stress: 5, happiness: -2, setFlags: { ignored_health: true } },
            },
          ],
        },
      ],
    },
    {
      id: "mid_health_followup",
      cat: "followup",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [46, 70],
      weight: 1,
      cooldown: 99,
      once: true,
      npc: "none",
      title: L("A Second Chance", "Una segunda oportunidad", "Uma segunda chance"),
      text: L(
        "The follow-up results are in. You can still turn things around, if you commit.",
        "Llegan los resultados de seguimiento. Aún puedes revertirlo, si te comprometes.",
        "Os resultados de acompanhamento chegaram. Você ainda pode reverter, se se comprometer.",
      ),
      choices: [
        {
          label: L("Commit to a healthier life", "Comprometerte con una vida sana", "Comprometer-se com uma vida saudável"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You walk every morning and cook real food. Your body thanks you.",
                "Caminas cada mañana y cocinas comida de verdad. Tu cuerpo te lo agradece.",
                "Você caminha toda manhã e cozinha comida de verdade. Seu corpo agradece.",
              ),
              effects: { health: 9, happiness: 5, confidence: 3, clearFlags: ["ignored_health"] },
            },
          ],
        },
        {
          label: L("Keep living like before", "Seguir como antes", "Continuar como antes"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "Nothing changes, and your body keeps the score.",
                "Nada cambia, y tu cuerpo lleva la cuenta.",
                "Nada muda, e seu corpo cobra a conta.",
              ),
              effects: { health: -8, happiness: -3, stress: 4 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_mentor",
      cat: "middle",
      tag: "Work",
      icon: "emoji/1f4bc.png",
      age: [46, 64],
      weight: 3,
      cooldown: 12,
      npc: "coworker",
      title: L("Pass It On", "Transmitirlo", "Passar adiante"),
      text: L(
        "A junior colleague, {first}, asks you to mentor them.",
        "Un colega junior, {first}, te pide que seas su mentor.",
        "Um colega júnior, {first}, pede para você ser mentor dele.",
      ),
      choices: [
        {
          label: L("Take them under your wing", "Tomarlo bajo tu ala", "Acolher sob sua asa"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You teach them everything you know and find new purpose in it.",
                "Le enseñas todo lo que sabes y encuentras un nuevo propósito.",
                "Você ensina tudo o que sabe e encontra um novo propósito nisso.",
              ),
              effects: { relationship: 6, happiness: 6, perf: 3, confidence: 3 },
            },
          ],
        },
        {
          label: L("Say you're too busy", "Decir que estás muy ocupado", "Dizer que está ocupado demais"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "They find someone else, and you feel a small pang of regret.",
                "Encuentran a otra persona, y sientes un pequeño remordimiento.",
                "Eles encontram outra pessoa, e você sente um pequeno remorso.",
              ),
              effects: { perf: 1, happiness: -2, relationship: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_career_peak",
      cat: "middle",
      tag: "Work",
      icon: "emoji/1f4c8.png",
      age: [46, 64],
      weight: 3,
      cooldown: 10,
      npc: "boss",
      title: L("Peak Earning Years", "Años de mayores ingresos", "Anos de maior renda"),
      text: L(
        "You're at the top of your game. {first} asks if you want more responsibility.",
        "Estás en tu mejor momento. {first} pregunta si quieres más responsabilidad.",
        "Você está no auge. {first} pergunta se quer mais responsabilidade.",
      ),
      choices: [
        {
          label: L("Take on more", "Asumir más", "Assumir mais"),
          outcomes: [
            {
              weight: 0.7,
              text: L(
                "You get the title and the raise, plus a calendar with no free space.",
                "Consigues el título y el aumento, más un calendario sin espacio libre.",
                "Você ganha o cargo e o aumento, além de uma agenda sem espaço livre.",
              ),
              effects: { raise: 0.15, perf: 6, happiness: 4, stress: 6 },
            },
            {
              weight: 0.3,
              text: L(
                "The extra work burns you out faster than the raise helps.",
                "El trabajo extra te agota más rápido de lo que ayuda el aumento.",
                "O trabalho extra te esgota mais rápido do que o aumento ajuda.",
              ),
              effects: { raise: 0.1, stress: 10, health: -4, happiness: -3 },
            },
          ],
        },
        {
          label: L("Coast for a while", "Ir con calma", "Ir com calma"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You protect your evenings and your peace of mind.",
                "Proteges tus noches y tu tranquilidad.",
                "Você protege suas noites e sua paz de espírito.",
              ),
              effects: { stress: -6, happiness: 3, perf: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_inheritance",
      cat: "middle",
      tag: "Money",
      icon: "emoji/1f4b0.png",
      age: [50, 64],
      weight: 2,
      cooldown: 30,
      once: true,
      npc: "parent",
      title: L("Inheritance", "Herencia", "Herança"),
      text: L(
        "A relative passes and leaves you something. Your {role} explains the paperwork.",
        "Un familiar fallece y te deja algo. Tu {role} explica los papeles.",
        "Um parente falece e deixa algo para você. Seu {role} explica a papelada.",
      ),
      choices: [
        {
          label: L("Accept it", "Aceptarla", "Aceitar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "It's bittersweet, but the money gives you room to breathe.",
                "Es agridulce, pero el dinero te da espacio para respirar.",
                "É agridoce, mas o dinheiro te dá espaço para respirar.",
              ),
              effects: { money: 8000, happiness: -2, stress: -4, relationship: 2 },
            },
          ],
        },
        {
          label: L("Give it to charity", "Donarlo a caridad", "Doar para caridade"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You donate most of it and feel a strange, quiet pride.",
                "Donas la mayor parte y sientes un orgullo extraño y silencioso.",
                "Você doa a maior parte e sente um orgulho estranho e silencioso.",
              ),
              effects: { money: 500, happiness: 7, confidence: 3, fame: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_divorce",
      cat: "middle",
      tag: "Love",
      icon: "emoji/1f494.png",
      age: [46, 64],
      weight: 2,
      cooldown: 40,
      once: true,
      major: true,
      npc: "lover",
      title: L("The Last Argument", "La última discusión", "A última discussão"),
      text: L(
        "You and {first} have been arguing for months. Tonight it comes to a head.",
        "Tú y {first} llevan meses discutiendo. Esta noche todo estalla.",
        "Você e {first} discutem há meses. Hoje à noite tudo explode.",
      ),
      choices: [
        {
          label: L("Try counseling", "Intentar terapia", "Tentar terapia"),
          outcomes: [
            {
              weight: 0.5,
              text: L(
                "It's painful, but you both show up and slowly rebuild something.",
                "Es doloroso, pero ambos se presentan y poco a poco reconstruyen algo.",
                "É doloroso, mas os dois comparecem e aos poucos reconstroem algo.",
              ),
              effects: { relationship: 8, happiness: 4, money: -1200, stress: -2 },
            },
            {
              weight: 0.5,
              text: L(
                "Counseling only makes the split clearer. You part ways.",
                "La terapia solo aclara la separación. Toman caminos distintos.",
                "A terapia só deixa a separação mais clara. Vocês se separam.",
              ),
              effects: { money: -4000, happiness: -14, stress: 10, relationship: -10 },
            },
          ],
        },
        {
          label: L("End it", "Terminarlo", "Terminar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You split everything down the middle and start over, older and wiser.",
                "Dividen todo por la mitad y empiezan de nuevo, mayores y más sabios.",
                "Vocês dividem tudo pela metade e recomeçam, mais velhos e mais sábios.",
              ),
              effects: { money: -5000, happiness: -10, stress: 8, confidence: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "mid_second_wind",
      cat: "middle",
      tag: "Life",
      icon: "emoji/1f4c8.png",
      age: [46, 60],
      weight: 3,
      cooldown: 15,
      npc: "none",
      title: L("Second Wind", "Segundo aire", "Segundo fôlego"),
      text: L(
        "You realize you still have decades left. What do you want to do with them?",
        "Te das cuenta de que aún te quedan décadas. ¿Qué quieres hacer con ellas?",
        "Você percebe que ainda tem décadas pela frente. O que quer fazer com elas?",
      ),
      choices: [
        {
          label: L("Train for something new", "Entrenar para algo nuevo", "Treinar para algo novo"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You start small, stay consistent, and surprise yourself.",
                "Empiezas poco a poco, mantienes la constancia y te sorprendes.",
                "Você começa pequeno, mantém a constância e se surpreende.",
              ),
              effects: { health: 7, confidence: 6, happiness: 5, smarts: 2 },
            },
          ],
        },
        {
          label: L("Accept where you are", "Aceptar dónde estás", "Aceitar onde está"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You make peace with your life and enjoy the quiet.",
                "Te reconcilas con tu vida y disfrutas la calma.",
                "Você se reconcilia com a vida e aproveita a calma.",
              ),
              effects: { stress: -6, happiness: 3, health: -1 },
            },
          ],
        },
      ],
    },

    /* ---------------- Senior (65+) ---------------- */
    {
      id: "senior_retirement",
      cat: "senior",
      tag: "Work",
      icon: "emoji/1f3e6.png",
      age: [65, 75],
      weight: 5,
      cooldown: 50,
      once: true,
      npc: "none",
      title: L("Retirement", "Jubilación", "Aposentadoria"),
      text: L(
        "You're finally old enough to stop working. The question is whether you want to.",
        "Por fin tienes edad para dejar de trabajar. La pregunta es si quieres.",
        "Você finalmente tem idade para parar de trabalhar. A questão é se quer.",
      ),
      choices: [
        {
          label: L("Retire", "Jubilarte", "Se aposentar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You sleep in, take up hobbies, and wonder why you waited so long.",
                "Duermes hasta tarde, empiezas pasatiempos y te preguntas por qué esperaste tanto.",
                "Você dorme até tarde, começa hobbies e se pergunta por que esperou tanto.",
              ),
              effects: { happiness: 8, stress: -10, health: 3, setFlags: { retired: true } },
            },
          ],
        },
        {
          label: L("Keep working", "Seguir trabajando", "Continuar trabalhando"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You stay busy and useful, though the body complains more each year.",
                "Sigues ocupado y útil, aunque el cuerpo se queja más cada año.",
                "Você continua ocupado e útil, embora o corpo reclame mais a cada ano.",
              ),
              effects: { money: 1000, happiness: 2, health: -3, stress: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_grandkid",
      cat: "senior",
      tag: "Family",
      icon: "emoji/1f9d1.png",
      age: [65, 90],
      weight: 4,
      cooldown: 4,
      npc: "grandchild",
      title: L("Grandchild Visit", "Visita del nieto", "Visita do neto"),
      text: L(
        "Your grandchild, {first}, runs through the door and asks you to play.",
        "Tu nieto, {first}, entra corriendo y te pide jugar.",
        "Seu neto, {first}, entra correndo e pede para brincar.",
      ),
      choices: [
        {
          label: L("Play all afternoon", "Jugar toda la tarde", "Brincar a tarde toda"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You're exhausted by dinner, but {he} won't stop talking about it.",
                "Estás agotado para la cena, pero {he} no deja de hablar de eso.",
                "Você fica exausto para o jantar, mas {he} não para de falar disso.",
              ),
              effects: { happiness: 9, health: -2, relationship: 7 },
            },
          ],
        },
        {
          label: L("Watch from the porch", "Mirar desde el porche", "Observar da varanda"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You wave and smile, and {he} plays with someone else.",
                "Saludas y sonríes, y {he} juega con otra persona.",
                "Você acena e sorri, e {he} brinca com outra pessoa.",
              ),
              effects: { happiness: 2, relationship: 1, health: 1 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_health",
      cat: "senior",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [65, 95],
      weight: 4,
      cooldown: 6,
      npc: "none",
      title: L("The Body Reminds You", "El cuerpo te recuerda", "O corpo te lembra"),
      text: L(
        "A new ache shows up and doesn't leave. Your doctor wants to run tests.",
        "Aparece un dolor nuevo y no se va. Tu médico quiere hacer pruebas.",
        "Aparece uma dor nova e não vai embora. Seu médico quer fazer exames.",
      ),
      choices: [
        {
          label: L("Get it checked", "Hacerte revisar", "Fazer os exames"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "They catch it early. With some changes, you'll be okay.",
                "Lo detectan a tiempo. Con algunos cambios, estarás bien.",
                "Eles detectam cedo. Com algumas mudanças, você vai ficar bem.",
              ),
              effects: {
                health: 4,
                stress: -2,
                condition: {
                  id: "aging_body",
                  years: 3,
                  annual: { health: -2 },
                  yearText: L(
                    "You manage your health one day at a time.",
                    "Manejas tu salud día a día.",
                    "Você cuida da saúde um dia de cada vez.",
                  ),
                  endText: L(
                    "You feel steadier than you have in years.",
                    "Te sientes más estable que en años.",
                    "Você se sente mais estável do que em anos.",
                  ),
                },
              },
              follow: { id: "senior_health_followup", after: 1 },
            },
          ],
        },
        {
          label: L("Walk it off", "Aguantar caminando", "Aguentar caminhando"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You ignore it, and it gets worse. Some things don't fix themselves.",
                "Lo ignoras, y empeora. Algunas cosas no se arreglan solas.",
                "Você ignora, e piora. Algumas coisas não se resolvem sozinhas.",
              ),
              effects: { health: -8, happiness: -3, stress: 4 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_health_followup",
      cat: "followup",
      tag: "Life",
      icon: "emoji/1f3e5.png",
      age: [65, 100],
      weight: 1,
      cooldown: 99,
      once: true,
      npc: "none",
      title: L("Health Plan", "Plan de salud", "Plano de saúde"),
      text: L(
        "Your treatment plan is working, but it demands discipline every single day.",
        "Tu plan de tratamiento funciona, pero exige disciplina todos los días.",
        "Seu plano de tratamento está funcionando, mas exige disciplina todos os dias.",
      ),
      choices: [
        {
          label: L("Stick to the plan", "Seguir el plan", "Seguir o plano"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You do the boring work, and the good days start outnumbering the bad.",
                "Haces el trabajo aburrido y los días buenos empiezan a superar a los malos.",
                "Você faz o trabalho chato e os dias bons começam a superar os ruins.",
              ),
              effects: { health: 7, happiness: 4, stress: -4 },
            },
          ],
        },
        {
          label: L("Skip the boring parts", "Saltarte lo aburrido", "Pular as partes chatas"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You feel fine for a while, then you don't.",
                "Te sientes bien un tiempo, luego ya no.",
                "Você se sente bem por um tempo, depois não.",
              ),
              effects: { health: -6, happiness: -2, stress: 3 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_travel",
      cat: "senior",
      tag: "Life",
      icon: "emoji/1f697.png",
      age: [65, 85],
      weight: 3,
      cooldown: 15,
      npc: "none",
      title: L("One Last Trip", "Un último viaje", "Uma última viagem"),
      text: L(
        "You've always wanted to see a place you've only read about. Now there's nothing stopping you.",
        "Siempre quisiste ver un lugar del que solo has leído. Ahora nada te detiene.",
        "Você sempre quis conhecer um lugar sobre o qual só leu. Agora nada impede.",
      ),
      choices: [
        {
          label: L("Book the trip", "Reservar el viaje", "Reservar a viagem"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You take the photos, buy the souvenirs, and feel young again.",
                "Tomas las fotos, compras los recuerdos y te sientes joven otra vez.",
                "Você tira as fotos, compra as lembranças e se sente jovem de novo.",
              ),
              effects: { money: -2500, happiness: 10, confidence: 4, health: -2 },
            },
          ],
        },
        {
          label: L("Save the money", "Guardar el dinero", "Guardar o dinheiro"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You stay home and look at the brochure now and then.",
                "Te quedas en casa y miras el folleto de vez en cuando.",
                "Você fica em casa e olha o folheto de vez em quando.",
              ),
              effects: { money: 300, happiness: -2 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_memoir",
      cat: "senior",
      tag: "Life",
      icon: "emoji/1f4dd.png",
      age: [68, 95],
      weight: 3,
      cooldown: 30,
      once: true,
      npc: "none",
      title: L("Write It Down", "Escribirlo", "Escrever tudo"),
      text: L(
        "You have stories nobody else can tell. Someone suggests you write them down.",
        "Tienes historias que nadie más puede contar. Alguien sugiere que las escribas.",
        "Você tem histórias que ninguém mais pode contar. Alguém sugere escrevê-las.",
      ),
      choices: [
        {
          label: L("Write your memoir", "Escribir tus memorias", "Escrever suas memórias"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You fill a notebook, then another. Your family treasures it.",
                "Llenas un cuaderno, luego otro. Tu familia lo atesora.",
                "Você enche um caderno, depois outro. Sua família valoriza.",
              ),
              effects: { smarts: 5, happiness: 8, relationship: 4, fame: 2 },
            },
          ],
        },
        {
          label: L("Keep the stories to yourself", "Guardar las historias", "Guardar as histórias"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You tell them aloud instead, to whoever will listen.",
                "Las cuentas en voz alta, a quien quiera escuchar.",
                "Você conta em voz alta, para quem quiser ouvir.",
              ),
              effects: { happiness: 4, confidence: 2 },
            },
          ],
        },
      ],
    },
    {
      id: "senior_loneliness",
      cat: "senior",
      tag: "Social",
      icon: "emoji/1f4f1.png",
      age: [70, 95],
      weight: 4,
      cooldown: 5,
      npc: "none",
      title: L("Quiet Days", "Días tranquilos", "Dias tranquilos"),
      text: L(
        "The phone doesn't ring as much anymore. The silence has started to feel heavy.",
        "El teléfono ya no suena tanto. El silencio ha empezado a pesar.",
        "O telefone não toca tanto assim. O silêncio começou a pesar.",
      ),
      choices: [
        {
          label: L("Call someone", "Llamar a alguien", "Ligar para alguém"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You reach out first, and the conversation lifts your whole week.",
                "Llamas tú primero, y la conversación te alegra toda la semana.",
                "Você liga primeiro, e a conversa alegra sua semana inteira.",
              ),
              effects: { happiness: 7, stress: -4, confidence: 2 },
            },
          ],
        },
        {
          label: L("Withdraw", "Aislarte", "Se isolar"),
          outcomes: [
            {
              weight: 1,
              text: L(
                "You let the days blur together and stop answering the door.",
                "Dejas que los días se mezclen y dejas de abrir la puerta.",
                "Você deixa os dias se misturarem e para de abrir a porta.",
              ),
              effects: { happiness: -5, health: -3, stress: 3 },
            },
          ],
        },
      ],
    },
  );
})();
