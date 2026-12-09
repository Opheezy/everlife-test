/*! Everlife Events — extra pack 2 (60). window.EVERLIFE_EVENTS */
(function () {
  "use strict";
  const P = (window.EVERLIFE_EVENTS = window.EVERLIFE_EVENTS || []);
  const L = (a) => ({ en: a[0], es: a[1], pt: a[2] });
  const E = (id, tag, icon, age, npc, t, x, c1, o1, e1, c2, o2, e2, extra) => {
    const ev = {
      id,
      cat: "extra",
      tag,
      icon: "emoji/" + icon + ".png",
      age,
      weight: 3,
      cooldown: 6,
      npc,
      title: L(t),
      text: L(x),
      choices: [
        { label: L(c1), outcomes: [{ weight: 1, text: L(o1), effects: e1 || {} }] },
        { label: L(c2), outcomes: [{ weight: 1, text: L(o2), effects: e2 || {} }] },
      ],
    };
    if (extra) Object.assign(ev, extra);
    P.push(ev);
  };

  // ---------------------------------------------------------------- child
  E(
    "p2_child_rainy_day", "Life", "1f3e0", [5, 10], "none",
    ["Rainy Day", "Día de lluvia", "Dia de chuva"],
    ["The sky opens up right after school.", "El cielo se abre justo después de clase.", "O céu abre logo depois da escola."],
    ["Jump in puddles", "Saltar en los charcos", "Pular nas poças"],
    ["You come home soaked and grinning.", "Llegas a casa empapado y sonriendo.", "Você chega em casa encharcado e sorrindo."],
    { happiness: 4, health: -1 },
    ["Build a blanket fort", "Construir un fuerte de mantas", "Construir um forte de cobertas"],
    ["The fort holds and the rain becomes background music.", "El fuerte aguanta y la lluvia se vuelve música de fondo.", "O forte aguenta e a chuva vira música de fundo."],
    { happiness: 3, confidence: 1 }
  );
  E(
    "p2_child_library_card", "School", "1f4da", [6, 10], "parent",
    ["Library Card", "Carné de biblioteca", "Carteira da biblioteca"],
    ["The librarian stamps your very own card.", "La bibliotecaria sella tu propio carné.", "A bibliotecária carimba sua própria carteira."],
    ["Borrow a stack", "Sacar un montón", "Pegar uma pilha"],
    ["You read past bedtime with a flashlight.", "Lees más allá de la hora de dormir con una linterna.", "Você lê depois da hora de dormir com uma lanterna."],
    { smarts: 3, happiness: 2 },
    ["Forget the card", "Olvidar el carné", "Esquecer a carteira"],
    ["The books stay on the shelf and so does the adventure.", "Los libros se quedan en la estantería y la aventura también.", "Os livros ficam na estante e a aventura também."],
    { happiness: -1 }
  );
  E(
    "p2_child_broken_toy", "Life", "1f9e9", [4, 9], "parent",
    ["Broken Toy", "Juguete roto", "Brinquedo quebrado"],
    ["A favorite toy loses an arm.", "Un juguete favorito pierde un brazo.", "Um brinquedo favorito perde um braço."],
    ["Try to fix it", "Intentar arreglarlo", "Tentar consertar"],
    ["The tape holds and the toy becomes a battle-scarred hero.", "La cinta aguanta y el juguete se vuelve un héroe con cicatrices.", "A fita segura e o brinquedo vira um herói cheio de cicatrizes."],
    { smarts: 2, confidence: 1, happiness: 2 },
    ["Ask for a new one", "Pedir uno nuevo", "Pedir um novo"],
    ["The new one is shinier but somehow less loved.", "El nuevo es más brillante pero de algún modo menos querido.", "O novo é mais brilhante mas de algum modo menos amado."],
    { happiness: 1, money: -20 }
  );
  E(
    "p2_child_playground_bully", "Social", "1f3d0", [7, 10], "classmate",
    ["Playground Bully", "Matón del patio", "Valentão do pátio"],
    ["{first} knocks over the tower you spent recess building.", "{first} derriba la torre que construiste en el recreo.", "{first} derruba a torre que você construiu no recreio."],
    ["Stand your ground", "Plantarte firme", "Ficar firme"],
    ["You speak up and the playground goes quiet.", "Hablas claro y el patio se queda en silencio.", "Você fala alto e o pátio fica em silêncio."],
    { confidence: 3, popularity: 1, stress: 2 },
    ["Tell the teacher", "Decírselo al profesor", "Contar ao professor"],
    ["The teacher handles it, but the whispers linger.", "El profesor lo resuelve, pero los murmullos siguen.", "O professor resolve, mas os sussurros continuam."],
    { stress: -2, trouble: -1 }
  );
  E(
    "p2_child_bake_cookies", "Family", "1f37f", [5, 10], "parent",
    ["Cookie Day", "Día de galletas", "Dia de biscoitos"],
    ["Flour is everywhere before the oven is even warm.", "Hay harina por todas partes antes de que el horno esté caliente.", "Tem farinha por todo lado antes do forno esquentar."],
    ["Bake together", "Hornear juntos", "Assar juntos"],
    ["The kitchen smells like heaven and the cookies vanish.", "La cocina huele a gloria y las galletas desaparecen.", "A cozinha cheira a paraíso e os biscoitos somem."],
    { happiness: 4, relationship: 2, health: -1 },
    ["Eat the dough", "Comerte la masa", "Comer a massa"],
    ["Your stomach regrets it within the hour.", "Tu estómago se arrepiente en una hora.", "Seu estômago se arrepende em uma hora."],
    { happiness: 2, health: -2 }
  );
  E(
    "p2_child_imaginary_friend", "Life", "1f9f8", [3, 7], "none",
    ["Imaginary Friend", "Amigo imaginario", "Amigo imaginário"],
    ["A dragon only you can see follows you everywhere.", "Un dragón que solo tú ves te sigue a todas partes.", "Um dragão que só você vê te segue por todo lado."],
    ["Play along", "Seguir el juego", "Entrar na brincadeira"],
    ["The dragon guards your room and the nights feel safe.", "El dragón protege tu cuarto y las noches se sienten seguras.", "O dragão guarda seu quarto e as noites parecem seguras."],
    { happiness: 3, confidence: 1 },
    ["Grow out of it", "Dejarlo atrás", "Deixar para trás"],
    ["The dragon fades, and the room feels a little emptier.", "El dragón se desvanece y el cuarto se siente un poco más vacío.", "O dragão some e o quarto parece um pouco mais vazio."],
    { smarts: 1, happiness: -1 }
  );
  E(
    "p2_child_first_bus", "School", "1f3eb", [6, 10], "classmate",
    ["First Bus Ride", "Primer viaje en bus", "Primeira viagem de ônibus"],
    ["The doors hiss open and the aisle is a wall of backpacks.", "Las puertas sisean y el pasillo es una pared de mochilas.", "As portas sibilam e o corredor é uma parede de mochilas."],
    ["Sit up front", "Sentarte adelante", "Sentar na frente"],
    ["The driver gives you a nod and the ride feels safe.", "El conductor te saluda y el viaje se siente seguro.", "O motorista acena e a viagem parece segura."],
    { confidence: 2, smarts: 1 },
    ["Squeeze in the back", "Apretarte atrás", "Apertar no fundo"],
    ["{first} saves you a seat and the ride is chaos.", "{first} te guarda un asiento y el viaje es un caos.", "{first} guarda um lugar e a viagem é um caos."],
    { friend: 40, happiness: 3, popularity: 1 }
  );
  E(
    "p2_child_snow_day", "School", "1f3e0", [6, 10], "none",
    ["Snow Day", "Día de nieve", "Dia de neve"],
    ["School is canceled and the hill behind the house is perfect.", "Suspenden las clases y la colina detrás de la casa es perfecta.", "A escola foi cancelada e a colina atrás de casa é perfeita."],
    ["Grab the sled", "Coger el trineo", "Pegar o trenó"],
    ["You fly down the hill and forget the cold.", "Bajas volando y olvidas el frío.", "Você desce voando e esquece o frio."],
    { happiness: 4, health: 2, confidence: 1 },
    ["Drink cocoa inside", "Tomar chocolate dentro", "Tomar chocolate dentro"],
    ["The window frosts over and the mug warms your hands.", "La ventana se escarcha y la taza te calienta las manos.", "A janela embaça e a caneca esquenta suas mãos."],
    { happiness: 3, health: 1 }
  );
  E(
    "p2_child_talent_show", "School", "1f3a4", [6, 10], "teacher",
    ["Talent Show", "Show de talentos", "Show de talentos"],
    ["The sign-up sheet has one empty line left.", "La hoja de inscripción tiene un renglón vacío.", "A lista de inscrição tem uma linha vazia."],
    ["Sign up to sing", "Inscribirte para cantar", "Inscrever-se para cantar"],
    ["Your voice cracks, but the applause is real.", "Tu voz se quiebra, pero el aplauso es real.", "Sua voz falha, mas os aplausos são reais."],
    { confidence: 3, popularity: 3, stress: 2 },
    ["Do a magic trick", "Hacer un truco de magia", "Fazer um truque de mágica"],
    ["The coin vanishes and the crowd gasps.", "La moneda desaparece y el público jadea.", "A moeda some e a plateia suspira."],
    { confidence: 2, popularity: 4, smarts: 1 }
  );
  E(
    "p2_child_babysitter", "Family", "1f3e0", [5, 10], "parent",
    ["Babysitter Night", "Noche de niñera", "Noite da babá"],
    ["Your parents leave and the sitter orders pizza.", "Tus padres se van y la niñera pide pizza.", "Seus pais saem e a babá pede pizza."],
    ["Be good", "Portarte bien", "Se comportar"],
    ["The night is calm and the pizza is perfect.", "La noche es tranquila y la pizza es perfecta.", "A noite é calma e a pizza é perfeita."],
    { happiness: 3, relationship: 1 },
    ["Prank the sitter", "Hacer una broma a la niñera", "Pregar uma peça na babá"],
    ["The prank lands, and so does the punishment.", "La broma sale, y el castigo también.", "A peça funciona, e o castigo também."],
    { happiness: 3, trouble: 1, relationship: -1 }
  );

  // ---------------------------------------------------------------- teen
  E(
    "p2_teen_parttime_cafe", "Money", "1f4b5", [15, 17], "none",
    ["Café Job", "Trabajo en cafetería", "Emprego no café"],
    ["The café on the corner needs someone after school.", "La cafetería de la esquina busca a alguien después de clase.", "O café da esquina precisa de alguém depois da aula."],
    ["Take the shift", "Aceptar el turno", "Aceitar o turno"],
    ["You learn to make foam and your own money.", "Aprendes a hacer espuma y tu propio dinero.", "Você aprende a fazer espuma e seu próprio dinheiro."],
    { money: 180, confidence: 2, stress: 2 },
    ["Keep studying", "Seguir estudiando", "Continuar estudando"],
    ["Your grades stay high and the café hires another.", "Tus notas siguen altas y la cafetería contrata a otro.", "Suas notas continuam altas e o café contrata outro."],
    { smarts: 3, happiness: 1 }
  );
  E(
    "p2_teen_gym", "Life", "1f3c8", [14, 17], "none",
    ["Gym Membership", "Membresía del gimnasio", "Academia"],
    ["A flyer promises a student discount for three months.", "Un folleto promete descuento de estudiante por tres meses.", "Um panfleto promete desconto de estudante por três meses."],
    ["Join and train", "Unirte y entrenar", "Entrar e treinar"],
    ["You get stronger and sleep like a rock.", "Te haces más fuerte y duermes como una piedra.", "Você fica mais forte e dorme como uma pedra."],
    { health: 3, confidence: 2, money: -60 },
    ["Skip it", "Saltártelo", "Pular"],
    ["The couch is free and the gym stays a fantasy.", "El sofá es gratis y el gimnasio sigue siendo una fantasía.", "O sofá é grátis e a academia continua fantasia."],
    { happiness: 1, health: -1 }
  );
  E(
    "p2_teen_band", "Social", "1f941", [14, 17], "friend",
    ["Garage Band", "Banda de garaje", "Banda de garagem"],
    ["{first} has a drum kit and a terrible idea.", "{first} tiene una batería y una idea terrible.", "{first} tem uma bateria e uma ideia péssima."],
    ["Join the band", "Unirte a la banda", "Entrar na banda"],
    ["You play one song badly and love every second.", "Tocan una canción mal y aman cada segundo.", "Vocês tocam uma música mal e amam cada segundo."],
    { friend: 40, happiness: 4, confidence: 2 },
    ["Just listen", "Solo escuchar", "Só escutar"],
    ["You become the band's biggest fan.", "Te vuelves el mayor fan de la banda.", "Você vira o maior fã da banda."],
    { friend: 20, happiness: 2 }
  );
  E(
    "p2_teen_scholarship", "School", "1f393", [16, 17], "teacher",
    ["Scholarship", "Beca", "Bolsa de estudos"],
    ["A teacher hands you a form for a competitive scholarship.", "Un profesor te da un formulario para una beca competitiva.", "Um professor te entrega um formulário para uma bolsa competitiva."],
    ["Apply", "Solicitarla", "Aplicar"],
    ["The essay takes a week, and the interview goes well.", "El ensayo toma una semana y la entrevista sale bien.", "O ensaio leva uma semana e a entrevista corre bem."],
    { grades: 3, confidence: 3, stress: 2 },
    ["Don't bother", "No molestarte", "Não se dar ao trabalho"],
    ["The deadline passes and the chance closes.", "El plazo pasa y la oportunidad se cierra.", "O prazo passa e a chance fecha."],
    { happiness: -2, smarts: 1 }
  );
  E(
    "p2_teen_rumor", "Social", "1f4f1", [13, 17], "classmate",
    ["Rumor Mill", "Molino de rumores", "Moinho de boatos"],
    ["A lie about you spreads through every group chat.", "Una mentira sobre ti se extiende por cada chat.", "Uma mentira sobre você se espalha por todos os grupos."],
    ["Confront it", "Enfrentarlo", "Enfrentar"],
    ["You set the record straight and most people listen.", "Aclaras todo y la mayoría escucha.", "Você esclarece e a maioria escuta."],
    { confidence: 3, popularity: 1, stress: 2 },
    ["Ignore it", "Ignorarlo", "Ignorar"],
    ["It fades in a week, but the sting stays.", "Se desvanece en una semana, pero el dolor queda.", "Some em uma semana, mas a dor fica."],
    { stress: 1, happiness: -1 }
  );
  E(
    "p2_teen_gaming_allnight", "Life", "1f3b8", [13, 17], "friend",
    ["All-Nighter", "Noche en vela", "Noite em claro"],
    ["{first} says the new update is worth losing sleep.", "{first} dice que la nueva actualización vale perder sueño.", "{first} diz que a nova atualização vale perder o sono."],
    ["Play all night", "Jugar toda la noche", "Jogar a noite toda"],
    ["You reach a new rank and pay for it at school.", "Llegas a un nuevo rango y lo pagas en la escuela.", "Você alcança um novo rank e paga por isso na escola."],
    { happiness: 4, smarts: -2, health: -2 },
    ["Log off", "Desconectarte", "Desconectar"],
    ["You wake up sharp and the game will still be there.", "Despiertas despejado y el juego seguirá ahí.", "Você acorda afiado e o jogo ainda vai estar lá."],
    { health: 2, smarts: 1, happiness: -1 }
  );
  E(
    "p2_teen_first_job_interview", "Work", "1f4bc", [16, 17], "none",
    ["First Interview", "Primera entrevista", "Primeira entrevista"],
    ["A shop calls you back for an interview tomorrow.", "Una tienda te llama para una entrevista mañana.", "Uma loja te chama para uma entrevista amanhã."],
    ["Prepare answers", "Preparar respuestas", "Preparar respostas"],
    ["You walk in calm and walk out with the job.", "Entras tranquilo y sales con el trabajo.", "Você entra calmo e sai com o emprego."],
    { perf: 2, confidence: 3, money: 100 },
    ["Show up casual", "Presentarte informal", "Aparecer informal"],
    ["The manager notices, and the call never comes.", "El gerente lo nota, y la llamada nunca llega.", "O gerente nota, e a ligação nunca chega."],
    { confidence: -2, stress: 2 }
  );
  E(
    "p2_teen_volunteer", "Social", "1f3e5", [14, 17], "none",
    ["Volunteer Day", "Día de voluntariado", "Dia de voluntariado"],
    ["A shelter needs help sorting donations this weekend.", "Un albergue necesita ayuda para clasificar donaciones este fin de semana.", "Um abrigo precisa de ajuda para separar doações neste fim de semana."],
    ["Sign up", "Apuntarte", "Inscrever-se"],
    ["You leave tired, useful and oddly happy.", "Sales cansado, útil y extrañamente feliz.", "Você sai cansado, útil e estranhamente feliz."],
    { happiness: 3, confidence: 2, friend: 20 },
    ["Hang out instead", "Salir con amigos", "Sair com amigos"],
    ["The afternoon is fun and forgettable.", "La tarde es divertida y olvidable.", "A tarde é divertida e esquecível."],
    { happiness: 2 }
  );
  E(
    "p2_teen_breakup", "Love", "1f494", [15, 17], "lover",
    ["First Breakup", "Primera ruptura", "Primeiro término"],
    ["The conversation has been coming for weeks.", "La conversación lleva semanas llegando.", "A conversa vem chegando há semanas."],
    ["Talk it through", "Hablarlo", "Conversar"],
    ["It hurts, but you both leave with your dignity.", "Duele, pero ambos salen con dignidad.", "Dói, mas vocês dois saem com dignidade."],
    { relationship: -3, stress: 2, confidence: 1 },
    ["Ghost them", "Desaparecer sin explicación", "Sumir sem explicação"],
    ["The silence is easier until the guilt arrives.", "El silencio es más fácil hasta que llega la culpa.", "O silêncio é mais fácil até a culpa chegar."],
    { stress: 3, happiness: -2, confidence: -1 }
  );
  E(
    "p2_teen_art_supplies", "School", "1f3a8", [13, 17], "teacher",
    ["Art Supplies", "Material de arte", "Materiais de arte"],
    ["The art teacher offers a spare set of paints.", "La profesora de arte ofrece un set de pinturas extra.", "A professora de arte oferece um kit de tintas extra."],
    ["Take them", "Aceptarlos", "Aceitar"],
    ["You paint something you actually like.", "Pintas algo que de verdad te gusta.", "Você pinta algo de que realmente gosta."],
    { confidence: 2, happiness: 3, smarts: 1 },
    ["Buy your own", "Comprar los tuyos", "Comprar os seus"],
    ["The shop has the good brushes, and you spend your savings.", "La tienda tiene los buenos pinceles, y gastas tus ahorros.", "A loja tem os pincéis bons, e você gasta suas economias."],
    { money: -40, happiness: 2 }
  );

  // ---------------------------------------------------------------- young
  E(
    "p2_young_roommate", "Life", "1f3e0", [18, 25], "friend",
    ["Roommate Wanted", "Se busca compañero de piso", "Procura-se colega de quarto"],
    ["{first} needs a place and you have a spare room.", "{first} necesita un lugar y tú tienes un cuarto libre.", "{first} precisa de um lugar e você tem um quarto vago."],
    ["Move in together", "Mudarse juntos", "Mudar juntos"],
    ["Rent is cheaper and the nights are louder.", "El alquiler es más barato y las noches son más ruidosas.", "O aluguel é mais barato e as noites são mais barulhentas."],
    { friend: 40, money: 200, happiness: 2, stress: 1 },
    ["Keep the space", "Mantener el espacio", "Manter o espaço"],
    ["The quiet is nice and the rent is all yours.", "El silencio es agradable y el alquiler es todo tuyo.", "O silêncio é bom e o aluguel é todo seu."],
    { happiness: 1, money: -100 }
  );
  E(
    "p2_young_credit_score", "Money", "1f4c8", [18, 25], "none",
    ["Credit Score", "Puntuación de crédito", "Score de crédito"],
    ["A bank app shows a number you have never checked.", "Una app del banco muestra un número que nunca revisaste.", "Um app do banco mostra um número que você nunca conferiu."],
    ["Check and fix it", "Revisarlo y arreglarlo", "Conferir e corrigir"],
    ["You spot an error and your score climbs.", "Encuentras un error y tu puntuación sube.", "Você acha um erro e seu score sobe."],
    { smarts: 2, confidence: 2, money: 100 },
    ["Ignore the number", "Ignorar el número", "Ignorar o número"],
    ["It stays a mystery until you need a loan.", "Sigue siendo un misterio hasta que necesitas un préstamo.", "Continua um mistério até você precisar de um empréstimo."],
    { stress: 1 }
  );
  E(
    "p2_young_networking", "Work", "1f4bc", [18, 25], "coworker",
    ["Networking Event", "Evento de networking", "Evento de networking"],
    ["{first} invites you to a mixer full of strangers.", "{first} te invita a un encuentro lleno de desconocidos.", "{first} te convida para um encontro cheio de estranhos."],
    ["Work the room", "Moverse por la sala", "Circular pela sala"],
    ["You collect three real contacts and one good lead.", "Consigues tres contactos reales y una buena pista.", "Você faz três contatos reais e uma boa pista."],
    { perf: 3, confidence: 2, popularity: 2 },
    ["Stay home", "Quedarte en casa", "Ficar em casa"],
    ["The evening is quiet and the opportunity passes.", "La noche es tranquila y la oportunidad pasa.", "A noite é calma e a oportunidade passa."],
    { happiness: 1, perf: -1 }
  );
  E(
    "p2_young_tattoo", "Life", "1f3a8", [18, 25], "none",
    ["Tattoo Idea", "Idea de tatuaje", "Ideia de tatuagem"],
    ["You have doodled the same design for months.", "Has garabateado el mismo diseño durante meses.", "Você rabisca o mesmo desenho há meses."],
    ["Get it done", "Hacerlo", "Fazer"],
    ["It hurts more than expected and looks better than hoped.", "Duele más de lo esperado y se ve mejor de lo que esperabas.", "Dói mais do que o esperado e fica melhor do que imaginava."],
    { confidence: 3, happiness: 3, money: -200 },
    ["Keep sketching", "Seguir dibujando", "Continuar desenhando"],
    ["You save the money and the design keeps evolving.", "Ahorras el dinero y el diseño sigue evolucionando.", "Você economiza e o desenho continua evoluindo."],
    { smarts: 1, money: 50 }
  );
  E(
    "p2_young_road_trip", "Life", "1f697", [18, 25], "friend",
    ["Road Trip", "Viaje por carretera", "Viagem de carro"],
    ["{first} has a car and a map with no plan.", "{first} tiene un coche y un mapa sin plan.", "{first} tem um carro e um mapa sem plano."],
    ["Hit the road", "Salir a la carretera", "Pegar a estrada"],
    ["Three days, two breakdowns and one perfect sunset.", "Tres días, dos averías y un atardecer perfecto.", "Três dias, duas panes e um pôr do sol perfeito."],
    { friend: 40, happiness: 6, money: -300 },
    ["Save for later", "Ahorrar para después", "Guardar para depois"],
    ["The map goes back in the drawer.", "El mapa vuelve al cajón.", "O mapa volta para a gaveta."],
    { money: 100, happiness: -1 }
  );
  E(
    "p2_young_gym_member", "Life", "1f3c8", [18, 25], "none",
    ["Gym Deal", "Oferta de gimnasio", "Promoção da academia"],
    ["A no-commitment pass is cheap for one month.", "Un pase sin compromiso es barato por un mes.", "Um passe sem compromisso é barato por um mês."],
    ["Sign up", "Apuntarte", "Inscrever-se"],
    ["You actually go, and the habit sticks.", "De verdad vas, y el hábito se queda.", "Você realmente vai, e o hábito fica."],
    { health: 3, confidence: 2, money: -50 },
    ["Run outside", "Correr afuera", "Correr na rua"],
    ["The park is free and the fresh air is better.", "El parque es gratis y el aire fresco es mejor.", "O parque é grátis e o ar fresco é melhor."],
    { health: 2, happiness: 1 }
  );
  E(
    "p2_young_plant", "Life", "1f3e0", [18, 25], "none",
    ["A New Plant", "Una planta nueva", "Uma planta nova"],
    ["A tiny plant arrives as a housewarming gift.", "Una planta diminuta llega como regalo de bienvenida.", "Uma plantinha chega como presente de casa nova."],
    ["Keep it alive", "Mantenerla viva", "Mantê-la viva"],
    ["New leaves appear and the room feels warmer.", "Aparecen hojas nuevas y el cuarto se siente más cálido.", "Folhas novas aparecem e o quarto fica mais aconchegante."],
    { happiness: 2, stress: -1 },
    ["Forget to water it", "Olvidar regarla", "Esquecer de regar"],
    ["It droops dramatically, like it is judging you.", "Se marchita dramáticamente, como si te juzgara.", "Ela murcha dramaticamente, como se estivesse te julgando."],
    { happiness: -1, stress: 1 }
  );
  E(
    "p2_young_cooking", "Life", "1f37f", [18, 25], "none",
    ["Dinner Plans", "Plan de cena", "Plano de jantar"],
    ["The fridge has random ingredients and no recipe.", "La nevera tiene ingredientes sueltos y ninguna receta.", "A geladeira tem ingredientes aleatórios e nenhuma receita."],
    ["Cook something new", "Cocinar algo nuevo", "Cozinhar algo novo"],
    ["It is ugly but delicious, and you are proud.", "Es feo pero delicioso, y estás orgulloso.", "É feio mas delicioso, e você fica orgulhoso."],
    { happiness: 3, confidence: 2, money: 20 },
    ["Order takeout", "Pedir comida", "Pedir delivery"],
    ["Dinner arrives hot and the dishes stay clean.", "La cena llega caliente y los platos siguen limpios.", "O jantar chega quente e os pratos ficam limpos."],
    { happiness: 2, money: -30 }
  );
  E(
    "p2_young_side_hustle", "Money", "1f4bb", [18, 25], "none",
    ["Side Hustle", "Negocio paralelo", "Renda extra"],
    ["A friend sells handmade candles and makes it look easy.", "Un amigo vende velas hechas a mano y lo hace parecer fácil.", "Um amigo vende velas artesanais e faz parecer fácil."],
    ["Start your own", "Empezar el tuyo", "Começar o seu"],
    ["The first sale feels better than the money.", "La primera venta se siente mejor que el dinero.", "A primeira venda é melhor que o dinheiro."],
    { money: 250, confidence: 3, stress: 2 },
    ["Rest instead", "Descansar", "Descansar"],
    ["Your evenings stay quiet and your energy returns.", "Tus noches siguen tranquilas y tu energía vuelve.", "Suas noites continuam calmas e sua energia volta."],
    { stress: -2, health: 1 }
  );
  E(
    "p2_young_friend_wedding", "Social", "1f492", [20, 25], "friend",
    ["Friend's Wedding", "Boda de un amigo", "Casamento de um amigo"],
    ["{first} is getting married and the invitation is fancy.", "{first} se casa y la invitación es elegante.", "{first} vai casar e o convite é chique."],
    ["Go and celebrate", "Ir y celebrar", "Ir e celebrar"],
    ["You dance until your feet hurt and mean every toast.", "Bailas hasta que te duelen los pies y brindas de corazón.", "Você dança até os pés doerem e brinda de coração."],
    { friend: 40, happiness: 5, money: -200 },
    ["Send a gift", "Enviar un regalo", "Enviar um presente"],
    ["Your friend understands, but the table has an empty chair.", "Tu amigo lo entiende, pero la mesa tiene una silla vacía.", "Seu amigo entende, mas a mesa tem uma cadeira vazia."],
    { friend: 10, money: -80 }
  );

  // ---------------------------------------------------------------- adult
  E(
    "p2_adult_pet", "Family", "1f436", [26, 45], "none",
    ["Adopt a Pet", "Adoptar una mascota", "Adotar um pet"],
    ["The shelter has a dog who will not stop watching you.", "El refugio tiene un perro que no deja de mirarte.", "O abrigo tem um cachorro que não para de te olhar."],
    ["Take them home", "Llevarlo a casa", "Levar para casa"],
    ["The house is messier, louder and much happier.", "La casa está más desordenada, más ruidosa y mucho más feliz.", "A casa fica mais bagunçada, mais barulhenta e muito mais feliz."],
    { happiness: 5, relationship: 2, money: -250, stress: 1 },
    ["Wait for later", "Esperar para después", "Esperar para depois"],
    ["You leave with a clean conscience and a quiet house.", "Sales con la conciencia limpia y una casa callada.", "Você sai com a consciência limpa e uma casa silenciosa."],
    { happiness: -1 }
  );
  E(
    "p2_adult_school_run", "Family", "1f476", [26, 45], "child",
    ["School Run", "Llevar al colegio", "Levar à escola"],
    ["Traffic is terrible and the bell rings in ten minutes.", "El tráfico es terrible y el timbre suena en diez minutos.", "O trânsito está terrível e o sinal toca em dez minutos."],
    ["Drive fast", "Conducir rápido", "Dirigir rápido"],
    ["You make it, barely, and the car smells like burnt clutch.", "Llegas, por poco, y el coche huele a embrague quemado.", "Você chega, por pouco, e o carro cheira a embreagem queimada."],
    { stress: 3, money: -100, relationship: 1 },
    ["Take the bus", "Tomar el autobús", "Pegar o ônibus"],
    ["It is calm and late, and the teacher understands.", "Es tranquilo y tarde, y la profesora lo entiende.", "É calmo e atrasado, e a professora entende."],
    { stress: -1, relationship: 1, smarts: 1 }
  );
  E(
    "p2_adult_workout", "Life", "1f3c8", [26, 45], "none",
    ["Fitness Kick", "Arranque fitness", "Impulso fitness"],
    ["A coworker talks about their morning workouts nonstop.", "Un compañero habla sin parar de sus entrenamientos matutinos.", "Um colega fala sem parar dos treinos matinais."],
    ["Join the routine", "Sumarte a la rutina", "Entrar na rotina"],
    ["Mornings hurt and afternoons feel sharper.", "Las mañanas duelen y las tardes se sienten más lúcidas.", "As manhãs doem e as tardes ficam mais afiadas."],
    { health: 3, confidence: 2, stress: -1 },
    ["Keep your mornings", "Mantener tus mañanas", "Manter suas manhãs"],
    ["The extra sleep is its own kind of medicine.", "El sueño extra es su propia medicina.", "O sono extra é um remédio à parte."],
    { health: 1, happiness: 1 }
  );
  E(
    "p2_adult_promotion_offer", "Work", "1f4bc", [26, 45], "boss",
    ["Promotion Offer", "Oferta de ascenso", "Oferta de promoção"],
    ["The boss offers more money and more responsibility.", "El jefe ofrece más dinero y más responsabilidad.", "O chefe oferece mais dinheiro e mais responsabilidade."],
    ["Accept", "Aceptar", "Aceitar"],
    ["The title feels good and the inbox doubles.", "El título se siente bien y la bandeja de entrada se duplica.", "O cargo é bom e a caixa de entrada dobra."],
    { raise: 2, perf: 2, stress: 3 },
    ["Decline politely", "Rechazar con educación", "Recusar com educação"],
    ["The boss respects it, and your evenings stay yours.", "El jefe lo respeta, y tus noches siguen siendo tuyas.", "O chefe respeita, e suas noites continuam suas."],
    { relationship: 2, stress: -2, happiness: 2 }
  );
  E(
    "p2_adult_neighbor", "Social", "1f3e0", [26, 45], "anyone",
    ["New Neighbor", "Nuevo vecino", "Novo vizinho"],
    ["Someone moves in next door and the boxes are everywhere.", "Alguien se muda al lado y las cajas están por todas partes.", "Alguém se muda ao lado e as caixas estão por todo lado."],
    ["Offer to help", "Ofrecer ayuda", "Oferecer ajuda"],
    ["You carry boxes all afternoon and gain a friend.", "Cargas cajas toda la tarde y ganas un amigo.", "Você carrega caixas a tarde toda e ganha um amigo."],
    { friend: 40, relationship: 2, happiness: 3 },
    ["Mind your business", "No meterte", "Não se meter"],
    ["The street stays quiet and a little colder.", "La calle sigue tranquila y un poco más fría.", "A rua continua calma e um pouco mais fria."],
    { happiness: -1 }
  );
  E(
    "p2_adult_insurance", "Money", "1f4c8", [26, 45], "none",
    ["Insurance Renewal", "Renovación del seguro", "Renovação do seguro"],
    ["The renewal letter is thicker than last year.", "La carta de renovación es más gruesa que el año pasado.", "A carta de renovação é mais grossa que no ano passado."],
    ["Compare plans", "Comparar planes", "Comparar planos"],
    ["You find the same cover for less and feel clever.", "Encuentras la misma cobertura por menos y te sientes listo.", "Você acha a mesma cobertura por menos e se sente esperto."],
    { money: 300, smarts: 2, stress: 1 },
    ["Just sign", "Firmar y listo", "Só assinar"],
    ["It is easy, and probably more expensive.", "Es fácil, y probablemente más caro.", "É fácil, e provavelmente mais caro."],
    { stress: -1, money: -100 }
  );
  E(
    "p2_adult_savings", "Money", "1f4b5", [26, 45], "none",
    ["Savings Plan", "Plan de ahorro", "Plano de poupança"],
    ["Your account balance looks smaller than it should.", "El saldo de tu cuenta parece menor de lo que debería.", "O saldo da sua conta parece menor do que deveria."],
    ["Automate savings", "Automatizar el ahorro", "Automatizar a poupança"],
    ["The money grows quietly and you stop noticing.", "El dinero crece en silencio y dejas de notarlo.", "O dinheiro cresce em silêncio e você para de notar."],
    { money: 400, smarts: 2, stress: -1 },
    ["Spend as usual", "Gastar como siempre", "Gastar como sempre"],
    ["The month is fun and the account stays thin.", "El mes es divertido y la cuenta sigue flaca.", "O mês é divertido e a conta continua magra."],
    { happiness: 2, money: -150 }
  );
  E(
    "p2_adult_hobby", "Life", "1f3a8", [26, 45], "none",
    ["A Real Hobby", "Un pasatiempo de verdad", "Um hobby de verdade"],
    ["You realize you only talk about work.", "Te das cuenta de que solo hablas de trabajo.", "Você percebe que só fala de trabalho."],
    ["Take up painting", "Empezar a pintar", "Começar a pintar"],
    ["The first canvas is bad and the second is not.", "El primer lienzo es malo y el segundo no.", "A primeira tela é ruim e a segunda não."],
    { happiness: 3, confidence: 2, stress: -2, money: -80 },
    ["Watch more TV", "Ver más televisión", "Ver mais TV"],
    ["The evenings pass quickly and blur together.", "Las noches pasan rápido y se mezclan.", "As noites passam rápido e se misturam."],
    { happiness: 1, smarts: -1 }
  );
  E(
    "p2_adult_family_trip", "Family", "1f680", [26, 45], "lover",
    ["Family Trip", "Viaje familiar", "Viagem em família"],
    ["The kids want the beach and your partner wants the mountains.", "Los niños quieren la playa y tu pareja quiere la montaña.", "As crianças querem a praia e seu parceiro quer a montanha."],
    ["Compromise", "Llegar a un acuerdo", "Fazer um acordo"],
    ["You find a lake with both and nobody complains.", "Encuentras un lago con ambos y nadie se queja.", "Você acha um lago com os dois e ninguém reclama."],
    { relationship: 3, happiness: 4, money: -600 },
    ["Pick the beach", "Elegir la playa", "Escolher a praia"],
    ["The kids are thrilled and your partner is quiet.", "Los niños están encantados y tu pareja está callada.", "As crianças ficam radiantes e seu parceiro fica quieto."],
    { happiness: 3, relationship: -2, money: -500 }
  );
  E(
    "p2_adult_mentor", "Work", "1f4bc", [26, 45], "coworker",
    ["Mentor Offer", "Oferta de mentoría", "Oferta de mentoria"],
    ["A junior coworker asks for advice every day.", "Un compañero nuevo pide consejo cada día.", "Um colega novo pede conselho todo dia."],
    ["Mentor them", "Ser su mentor", "Ser mentor"],
    ["Teaching sharpens your own thinking.", "Enseñar afina tu propio pensamiento.", "Ensinar afia seu próprio pensamento."],
    { perf: 3, smarts: 2, relationship: 2 },
    ["Keep it brief", "Ser breve", "Ser breve"],
    ["You save time and the junior finds someone else.", "Ahorras tiempo y el nuevo encuentra a otra persona.", "Você economiza tempo e o novato acha outra pessoa."],
    { stress: -1, perf: 1 }
  );
  E(
    "p2_adult_health_check", "Life", "1f3e5", [26, 45], "none",
    ["Health Check", "Chequeo de salud", "Check-up"],
    ["A routine checkup is overdue by two years.", "Un chequeo de rutina está atrasado dos años.", "Um check-up de rotina está atrasado dois anos."],
    ["Book it", "Reservarlo", "Marcar"],
    ["The doctor catches something early and fixes it.", "El médico detecta algo a tiempo y lo soluciona.", "O médico detecta algo cedo e resolve."],
    { health: 4, stress: -2, money: -100 },
    ["Postpone again", "Posponerlo otra vez", "Adiar de novo"],
    ["You feel fine, and the worry hides in the background.", "Te sientes bien, y la preocupación se esconde de fondo.", "Você se sente bem, e a preocupação se esconde no fundo."],
    { health: -2, stress: 1 }
  );
  E(
    "p2_adult_friend_reunion", "Social", "1f37a", [26, 45], "friend",
    ["Old Friends", "Viejos amigos", "Velhos amigos"],
    ["{first} is in town for one night only.", "{first} está en la ciudad solo una noche.", "{first} está na cidade só uma noite."],
    ["Meet up", "Quedar", "Encontrar"],
    ["It is like no time passed at all.", "Es como si no hubiera pasado el tiempo.", "É como se o tempo não tivesse passado."],
    { friend: 40, happiness: 4 },
    ["Stay in", "Quedarte en casa", "Ficar em casa"],
    ["You rest, and the message goes unanswered.", "Descansas, y el mensaje queda sin respuesta.", "Você descansa, e a mensagem fica sem resposta."],
    { happiness: -1, stress: -1 }
  );

  // ---------------------------------------------------------------- middle
  E(
    "p2_mid_knee", "Life", "1f3e5", [46, 64], "none",
    ["Knee Pain", "Dolor de rodilla", "Dor no joelho"],
    ["The stairs have started to feel like a workout.", "Las escaleras han empezado a sentirse como un entrenamiento.", "As escadas começaram a parecer um treino."],
    ["Try physio", "Probar fisioterapia", "Tentar fisioterapia"],
    ["The exercises are boring and the pain fades.", "Los ejercicios son aburridos y el dolor se va.", "Os exercícios são chatos e a dor some."],
    { health: 3, stress: -1, money: -200 },
    ["Ignore it", "Ignorarlo", "Ignorar"],
    ["It gets worse at the worst possible moment.", "Empeora en el peor momento posible.", "Piora na pior hora possível."],
    { health: -3, stress: 2 }
  );
  E(
    "p2_mid_hearing_test", "Life", "1f4f1", [46, 64], "none",
    ["Hearing Test", "Prueba de audición", "Teste de audição"],
    ["The TV volume keeps creeping up.", "El volumen de la tele sigue subiendo.", "O volume da TV continua subindo."],
    ["Take the test", "Hacer la prueba", "Fazer o teste"],
    ["The results explain a lot and help arrives.", "Los resultados explican mucho y llega la ayuda.", "Os resultados explicam muito e a ajuda chega."],
    { health: 2, smarts: 2, happiness: 2 },
    ["Turn it up more", "Subirlo más", "Aumentar mais"],
    ["Conversations get shorter and you miss the jokes.", "Las conversaciones se acortan y te pierdes los chistes.", "As conversas encurtam e você perde as piadas."],
    { happiness: -2, relationship: -1 }
  );
  E(
    "p2_mid_dental", "Life", "1f48a", [46, 64], "none",
    ["Dental Bill", "Factura dental", "Conta do dentista"],
    ["A tooth aches and the quote is not small.", "Un diente duele y el presupuesto no es pequeño.", "Um dente dói e o orçamento não é pequeno."],
    ["Get it fixed", "Arreglarlo", "Consertar"],
    ["The pain disappears and you can chew again.", "El dolor desaparece y puedes masticar otra vez.", "A dor some e você pode mastigar de novo."],
    { health: 2, happiness: 3, money: -400 },
    ["Wait and see", "Esperar a ver", "Esperar para ver"],
    ["The ache becomes a constant, quiet companion.", "El dolor se vuelve un compañero constante y callado.", "A dor vira uma companhia constante e silenciosa."],
    { health: -2, stress: 2 }
  );
  E(
    "p2_mid_skin_check", "Life", "1f3e5", [46, 64], "none",
    ["Skin Check", "Revisión de la piel", "Chequeio da pele"],
    ["A spot has changed shape and you keep looking at it.", "Una mancha ha cambiado de forma y no dejas de mirarla.", "Uma mancha mudou de forma e você não para de olhar."],
    ["Get it checked", "Revisarla", "Checar"],
    ["It is harmless, and the relief is enormous.", "Es inofensiva, y el alivio es enorme.", "É inofensiva, e o alívio é enorme."],
    { health: 3, stress: -3, happiness: 2 },
    ["Hope it fades", "Esperar que se vaya", "Esperar que suma"],
    ["It stays, and so does the worry.", "Se queda, y la preocupación también.", "Ela fica, e a preocupação também."],
    { stress: 3, health: -1 }
  );
  E(
    "p2_mid_sleep", "Life", "1f3e0", [46, 64], "none",
    ["Sleep Trouble", "Problemas de sueño", "Problema de sono"],
    ["You wake at 3 a.m. and cannot explain why.", "Despiertas a las 3 de la mañana y no sabes por qué.", "Você acorda às 3 da manhã e não sabe por quê."],
    ["Build a routine", "Crear una rutina", "Criar uma rotina"],
    ["Less caffeine and more walking bring the nights back.", "Menos cafeína y más caminatas devuelven las noches.", "Menos cafeína e mais caminhada trazem as noites de volta."],
    { health: 2, stress: -2, happiness: 1 },
    ["Push through", "Aguantar", "Aguentar"],
    ["The days blur and the coffee gets stronger.", "Los días se difuminan y el café se hace más fuerte.", "Os dias se confundem e o café fica mais forte."],
    { health: -2, stress: 3 }
  );
  E(
    "p2_mid_cholesterol", "Life", "1f48a", [46, 64], "none",
    ["Cholesterol", "Colesterol", "Colesterol"],
    ["The test results come back with a warning.", "Los resultados llegan con una advertencia.", "Os resultados chegam com um aviso."],
    ["Change the diet", "Cambiar la dieta", "Mudar a dieta"],
    ["The numbers improve and the food is not terrible.", "Los números mejoran y la comida no es tan mala.", "Os números melhoram e a comida não é tão ruim."],
    { health: 3, happiness: 1, stress: -1 },
    ["Take the pills", "Tomar las pastillas", "Tomar os remédios"],
    ["It works, but you still feel the same.", "Funciona, pero sigues sintiéndote igual.", "Funciona, mas você continua se sentindo igual."],
    { health: 2, money: -150 }
  );
  E(
    "p2_mid_volunteer", "Social", "1f3e5", [46, 64], "none",
    ["Community Service", "Servicio comunitario", "Serviço comunitário"],
    ["The food bank needs drivers on Saturdays.", "El banco de alimentos necesita conductores los sábados.", "O banco de alimentos precisa de motoristas aos sábados."],
    ["Volunteer", "Ser voluntario", "Ser voluntário"],
    ["The route is long and the gratitude is real.", "La ruta es larga y la gratitud es real.", "A rota é longa e a gratidão é real."],
    { happiness: 4, relationship: 2, confidence: 1 },
    ["Sleep in", "Dormir hasta tarde", "Dormir até tarde"],
    ["The morning is restful and the food bank finds someone.", "La mañana es descansada y el banco encuentra a alguien.", "A manhã é descansada e o banco acha alguém."],
    { health: 1, happiness: 1 }
  );
  E(
    "p2_mid_travel", "Life", "1f680", [46, 64], "lover",
    ["Big Trip", "Gran viaje", "Grande viagem"],
    ["You have the time and almost the money for a trip abroad.", "Tienes el tiempo y casi el dinero para un viaje al extranjero.", "Você tem o tempo e quase o dinheiro para uma viagem ao exterior."],
    ["Go now", "Ir ahora", "Ir agora"],
    ["The photos are good and the memories are better.", "Las fotos son buenas y los recuerdos son mejores.", "As fotos são boas e as memórias são melhores."],
    { happiness: 6, smarts: 2, money: -2500 },
    ["Wait a year", "Esperar un año", "Esperar um ano"],
    ["The savings grow and the map stays on the wall.", "Los ahorros crecen y el mapa se queda en la pared.", "As economias crescem e o mapa fica na parede."],
    { money: 500, happiness: -1 }
  );
  E(
    "p2_mid_grandparent", "Family", "1f476", [46, 64], "child",
    ["Grandkid Weekend", "Fin de semana con el nieto", "Fim de semana com o neto"],
    ["Your child drops off the grandkids with a hopeful smile.", "Tu hijo deja a los nietos con una sonrisa esperanzada.", "Seu filho deixa os netos com um sorriso esperançoso."],
    ["Say yes", "Decir que sí", "Dizer sim"],
    ["The house is chaos and your heart is full.", "La casa es un caos y tu corazón está lleno.", "A casa é um caos e seu coração está cheio."],
    { happiness: 5, relationship: 3, health: -1 },
    ["Say you're busy", "Decir que estás ocupado", "Dizer que está ocupado"],
    ["The weekend is quiet and the house feels too big.", "El fin de semana es tranquilo y la casa se siente demasiado grande.", "O fim de semana é calmo e a casa parece grande demais."],
    { happiness: -1 }
  );
  E(
    "p2_mid_will", "Money", "1f4dd", [46, 64], "none",
    ["Write a Will", "Escribir un testamento", "Escrever um testamento"],
    ["A friend's sudden passing makes you think about paperwork.", "La muerte repentina de un amigo te hace pensar en trámites.", "A morte repentina de um amigo te faz pensar em documentos."],
    ["Get it done", "Hacerlo", "Fazer"],
    ["The forms are grim and the relief is real.", "Los formularios son sombríos y el alivio es real.", "Os formulários são sombrios e o alívio é real."],
    { stress: -3, relationship: 2, money: -150 },
    ["Put it off", "Dejarlo para luego", "Deixar para depois"],
    ["The thought stays in the back of your mind.", "El pensamiento se queda en el fondo de tu mente.", "O pensamento fica no fundo da sua mente."],
    { stress: 2 }
  );
  E(
    "p2_mid_hobby", "Life", "1f3a8", [46, 64], "none",
    ["Painting Class", "Clase de pintura", "Aula de pintura"],
    ["The community center offers a cheap evening class.", "El centro comunitario ofrece una clase nocturna barata.", "O centro comunitário oferece uma aula noturna barata."],
    ["Enroll", "Inscribirte", "Inscrever-se"],
    ["You discover a steady hand you did not know you had.", "Descubres un pulso firme que no sabías que tenías.", "Você descobre uma mão firme que não sabia ter."],
    { happiness: 3, confidence: 2, smarts: 1, money: -60 },
    ["Stay home", "Quedarte en casa", "Ficar em casa"],
    ["The evenings are comfortable and repetitive.", "Las noches son cómodas y repetitivas.", "As noites são confortáveis e repetitivas."],
    { happiness: 1 }
  );
  E(
    "p2_mid_old_friend", "Social", "1f4f1", [46, 64], "friend",
    ["Old Number", "Número viejo", "Número antigo"],
    ["A name from decades ago appears on your phone.", "Un nombre de hace décadas aparece en tu teléfono.", "Um nome de décadas atrás aparece no seu telefone."],
    ["Call back", "Devolver la llamada", "Retornar a ligação"],
    ["You talk for two hours and it feels like minutes.", "Hablan durante dos horas y se siente como minutos.", "Vocês falam por duas horas e parece minutos."],
    { friend: 40, happiness: 4, relationship: 1 },
    ["Let it ring", "Dejar que suene", "Deixar tocar"],
    ["The missed call sits there, a small open door.", "La llamada perdida se queda ahí, una pequeña puerta abierta.", "A chamada perdida fica ali, uma pequena porta aberta."],
    { happiness: -1 }
  );

  // ---------------------------------------------------------------- senior
  E(
    "p2_senior_bridge", "Social", "1f3b2", [65, 100], "friend",
    ["Bridge Club", "Club de bridge", "Clube de bridge"],
    ["{first} needs a fourth for the afternoon table.", "{first} necesita un cuarto para la mesa de la tarde.", "{first} precisa de um quarto para a mesa da tarde."],
    ["Join the table", "Unirte a la mesa", "Entrar na mesa"],
    ["You lose badly and laugh the whole time.", "Pierdes mal y ríes todo el tiempo.", "Você perde feio e ri o tempo todo."],
    { friend: 40, happiness: 3, smarts: 2 },
    ["Watch the game", "Mirar la partida", "Assistir à partida"],
    ["You learn the rules and keep your cards close.", "Aprendes las reglas y te guardas las cartas.", "Você aprende as regras e guarda as cartas."],
    { smarts: 1, happiness: 2 }
  );
  E(
    "p2_senior_garden", "Life", "1f3e0", [65, 100], "none",
    ["Garden Plot", "Huerto", "Horta"],
    ["The community garden has one plot left.", "El jardín comunitario tiene un lote libre.", "A horta comunitária tem um canteiro livre."],
    ["Take the plot", "Tomar el lote", "Pegar o canteiro"],
    ["Tomatoes appear and neighbors start talking to you.", "Aparecen tomates y los vecinos empiezan a hablarte.", "Tomates aparecem e os vizinhos começam a falar com você."],
    { happiness: 3, health: 2, relationship: 2 },
    ["Let someone else", "Dejarlo para otro", "Deixar para outro"],
    ["You admire the garden from the path.", "Admiras el jardín desde el camino.", "Você admira a horta do caminho."],
    { happiness: 1 }
  );
  E(
    "p2_senior_pharmacy", "Life", "1f48a", [65, 100], "none",
    ["Pill Organizer", "Pastillero", "Organizador de remédios"],
    ["The pharmacy bag is a small mountain of bottles.", "La bolsa de la farmacia es una pequeña montaña de frascos.", "A sacola da farmácia é uma pequena montanha de frascos."],
    ["Sort them carefully", "Ordenarlos con cuidado", "Separar com cuidado"],
    ["The week is clear and the doses are right.", "La semana queda clara y las dosis son correctas.", "A semana fica clara e as doses certas."],
    { health: 3, stress: -2 },
    ["Wing it", "Improvisar", "Improvisar"],
    ["You double a dose and spend the afternoon dizzy.", "Duplicas una dosis y pasas la tarde mareado.", "Você dobra uma dose e passa a tarde tonto."],
    { health: -3, stress: 2 }
  );
  E(
    "p2_senior_mobility", "Life", "1f6f5", [65, 100], "none",
    ["Mobility Scooter", "Scooter de movilidad", "Scooter de mobilidade"],
    ["The hill to the shops has become a mountain.", "La cuesta a las tiendas se ha vuelto una montaña.", "A ladeira até as lojas virou uma montanha."],
    ["Get a scooter", "Comprar un scooter", "Comprar um scooter"],
    ["The shops are close again and independence returns.", "Las tiendas vuelven a estar cerca y la independencia regresa.", "As lojas ficam perto de novo e a independência volta."],
    { happiness: 4, health: 1, money: -600 },
    ["Ask for rides", "Pedir que te lleven", "Pedir carona"],
    ["People are kind, but the errands depend on them.", "La gente es amable, pero los recados dependen de ellos.", "As pessoas são gentis, mas os recados dependem delas."],
    { relationship: 2, happiness: -1 }
  );
  E(
    "p2_senior_memories", "Life", "1f4f7", [65, 100], "grandchild",
    ["Old Photos", "Fotos viejas", "Fotos antigas"],
    ["{first} finds a box of photos and asks who everyone is.", "{first} encuentra una caja de fotos y pregunta quién es cada uno.", "{first} acha uma caixa de fotos e pergunta quem é cada um."],
    ["Tell the stories", "Contar las historias", "Contar as histórias"],
    ["The afternoon disappears into names and laughter.", "La tarde desaparece entre nombres y risas.", "A tarde some entre nomes e risadas."],
    { happiness: 5, relationship: 3, smarts: 1 },
    ["Keep them boxed", "Dejarlas en la caja", "Deixar na caixa"],
    ["The photos go back on the shelf and the questions stop.", "Las fotos vuelven a la estantería y las preguntas se detienen.", "As fotos voltam para a prateleira e as perguntas param."],
    { happiness: -1 }
  );
  E(
    "p2_senior_pet", "Life", "1f436", [65, 100], "none",
    ["A Small Companion", "Una pequeña compañía", "Uma pequena companhia"],
    ["A neighbor's cat keeps visiting your porch.", "El gato de un vecino no deja de visitar tu porche.", "O gato de um vizinho não para de visitar sua varanda."],
    ["Let it stay", "Dejarlo quedarse", "Deixar ficar"],
    ["The cat moves in and the house stops being quiet.", "El gato se muda y la casa deja de estar callada.", "O gato se muda e a casa deixa de ser silenciosa."],
    { happiness: 4, health: 1, relationship: 1 },
    ["Shoo it away", "Ahuyentarlo", "Espantá-lo"],
    ["The porch is tidy and the afternoons are long.", "El porche queda ordenado y las tardes son largas.", "A varanda fica arrumada e as tardes são longas."],
    { happiness: -1 }
  );
})();
