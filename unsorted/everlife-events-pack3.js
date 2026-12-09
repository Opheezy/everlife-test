/*! Everlife Events — extra pack 3 (60) → 330 total. window.EVERLIFE_EVENTS */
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
    "p3_child_rainbow", "Life", "1f3e0", [4, 9], "parent",
    ["Rainbow", "Arcoíris", "Arco-íris"],
    ["A rainbow ends right behind the neighbor's fence.", "Un arcoíris termina justo detrás de la valla del vecino.", "Um arco-íris termina logo atrás do muro do vizinho."],
    ["Chase it", "Perseguirlo", "Perseguir"],
    ["You never reach the end, but the run is the best part.", "Nunca llegas al final, pero la carrera es lo mejor.", "Você nunca chega ao fim, mas a corrida é a melhor parte."],
    { happiness: 3, health: 1 },
    ["Draw it", "Dibujarlo", "Desenhar"],
    ["Your crayon rainbow lasts longer than the real one.", "Tu arcoíris de cera dura más que el real.", "Seu arco-íris de giz dura mais que o real."],
    { happiness: 2, smarts: 1 }
  );
  E(
    "p3_child_pet_fish", "Family", "1f436", [5, 10], "parent",
    ["Pet Fish", "Pez mascota", "Peixe de estimação"],
    ["A goldfish circles its bowl and looks hungry.", "Un pez dorado da vueltas en su pecera y parece hambriento.", "Um peixinho dourado circula no aquário e parece faminto."],
    ["Feed it a little", "Darle un poco", "Dar um pouco"],
    ["The fish is happy and the water stays clear.", "El pez está feliz y el agua sigue clara.", "O peixe fica feliz e a água continua limpa."],
    { happiness: 2, confidence: 1 },
    ["Feed it a lot", "Darle mucho", "Dar muito"],
    ["The water clouds over and the fish looks offended.", "El agua se enturbia y el pez parece ofendido.", "A água fica turva e o peixe parece ofendido."],
    { happiness: 1, stress: 1 }
  );
  E(
    "p3_child_show_and_tell", "School", "1f3eb", [6, 10], "teacher",
    ["Show and Tell", "Mostrar y contar", "Mostrar e contar"],
    ["The teacher points at you and the class turns around.", "La profesora te señala y la clase se gira.", "A professora aponta para você e a turma se vira."],
    ["Bring a cool rock", "Llevar una piedra genial", "Levar uma pedra legal"],
    ["The rock has a fossil and the class gasps.", "La piedra tiene un fósil y la clase jadea.", "A pedra tem um fóssil e a turma suspira."],
    { popularity: 2, smarts: 2, confidence: 2 },
    ["Bring a toy", "Llevar un juguete", "Levar um brinquedo"],
    ["Everyone wants a turn with it.", "Todos quieren turnarse con él.", "Todos querem brincar com ele."],
    { popularity: 3, happiness: 2 }
  );
  E(
    "p3_child_scraped_knee", "Life", "1f3e5", [4, 9], "parent",
    ["Scraped Knee", "Rodilla raspada", "Joelho ralado"],
    ["You trip on the sidewalk and the knee is a mess.", "Tropiezas en la acera y la rodilla queda hecha un desastre.", "Você tropeça na calçada e o joelho fica um desastre."],
    ["Clean and bandage", "Limpiar y vendar", "Limpar e enfaixar"],
    ["It stings and then it is fine.", "Escuece y luego está bien.", "Arde e depois fica bem."],
    { health: 2, happiness: 1 },
    ["Keep playing", "Seguir jugando", "Continuar brincando"],
    ["The fun continues and the scrape gets dirt in it.", "La diversión sigue y la herida se llena de tierra.", "A diversão continua e o ralado junta terra."],
    { happiness: 3, health: -1 }
  );
  E(
    "p3_child_lego", "Life", "1f9e9", [5, 10], "sibling",
    ["The Last Brick", "La última pieza", "A última peça"],
    ["One red brick is missing and both of you need it.", "Falta un ladrillo rojo y los dos lo necesitan.", "Falta uma peça vermelha e vocês dois precisam dela."],
    ["Share the build", "Compartir la construcción", "Compartilhar a construção"],
    ["You build something twice as big together.", "Construyen algo el doble de grande juntos.", "Vocês constroem algo duas vezes maior juntos."],
    { relationship: 3, happiness: 3, smarts: 1 },
    ["Hide the brick", "Esconder la pieza", "Esconder a peça"],
    ["The tower is yours, and the room is very quiet.", "La torre es tuya, y el cuarto está muy callado.", "A torre é sua, e o quarto fica muito quieto."],
    { happiness: 2, relationship: -2 }
  );
  E(
    "p3_child_school_bus_late", "School", "1f3eb", [6, 10], "none",
    ["Late Bus", "Autobús tarde", "Ônibus atrasado"],
    ["The bus is ten minutes late and it is starting to rain.", "El autobús llega diez minutos tarde y empieza a llover.", "O ônibus está dez minutos atrasado e começa a chover."],
    ["Run for school", "Correr a la escuela", "Correr para a escola"],
    ["You arrive soaked but on time.", "Llegas empapado pero a tiempo.", "Você chega encharcado mas na hora."],
    { health: 1, stress: 2, smarts: 1 },
    ["Wait under the tree", "Esperar bajo el árbol", "Esperar debaixo da árvore"],
    ["The bus comes and the driver thanks you for waiting.", "El autobús llega y el conductor agradece que esperaras.", "O ônibus chega e o motorista agradece por esperar."],
    { happiness: 1, stress: -1 }
  );
  E(
    "p3_child_puddle_boots", "Life", "1f3e0", [4, 8], "parent",
    ["Boots or Sneakers", "Botas o zapatillas", "Botas ou tênis"],
    ["The puddles are huge and your shoes are new.", "Los charcos son enormes y tus zapatos son nuevos.", "As poças são enormes e seus sapatos são novos."],
    ["Wear the boots", "Ponerte las botas", "Usar as botas"],
    ["You stomp through everything and stay dry.", "Pisotas todo y te mantienes seco.", "Você pisa em tudo e fica seco."],
    { happiness: 3, health: 1 },
    ["Risk the sneakers", "Arriesgar las zapatillas", "Arriscar os tênis"],
    ["The first puddle wins immediately.", "El primer charco gana de inmediato.", "A primeira poça vence na hora."],
    { happiness: 2, stress: 1 }
  );
  E(
    "p3_child_birthday_wish", "Life", "1f381", [5, 10], "none",
    ["Birthday Wish", "Deseo de cumpleaños", "Desejo de aniversário"],
    ["The candles are lit and everyone waits.", "Las velas están encendidas y todos esperan.", "As velas estão acesas e todos esperam."],
    ["Make a secret wish", "Pedir un deseo secreto", "Fazer um pedido secreto"],
    ["You keep it to yourself and smile at the cake.", "Te lo guardas y sonríes al pastel.", "Você guarda para si e sorri para o bolo."],
    { happiness: 4 },
    ["Wish out loud for everyone", "Desear en voz alta para todos", "Desejar em voz alta para todos"],
    ["The room cheers and the wish feels shared.", "La sala aplaude y el deseo se siente compartido.", "A sala vibra e o desejo parece compartilhado."],
    { happiness: 3, popularity: 2 }
  );

  // ---------------------------------------------------------------- teen
  E(
    "p3_teen_skateboard", "Life", "1f6f5", [13, 17], "friend",
    ["Skate Trick", "Truco de skate", "Manobra de skate"],
    ["{first} lands a kickflip and hands you the board.", "{first} aterriza un kickflip y te pasa la tabla.", "{first} acerta um kickflip e te entrega o skate."],
    ["Try the trick", "Intentar el truco", "Tentar a manobra"],
    ["You fall twice, land it once, and feel unstoppable.", "Caes dos veces, lo logras una, y te sientes imparable.", "Você cai duas vezes, acerta uma, e se sente imbatível."],
    { confidence: 3, happiness: 4, health: -1 },
    ["Watch and learn", "Mirar y aprender", "Olhar e aprender"],
    ["You study the footwork and save your wrists.", "Estudias los pies y te salvas las muñecas.", "Você estuda os pés e salva os pulsos."],
    { smarts: 2, happiness: 2 }
  );
  E(
    "p3_teen_photography", "School", "1f4f7", [14, 17], "teacher",
    ["Photo Club", "Club de fotografía", "Clube de fotografia"],
    ["The club needs someone to shoot the yearbook.", "El club necesita a alguien para el anuario.", "O clube precisa de alguien para o anuário."],
    ["Join the club", "Unirte al club", "Entrar no clube"],
    ["Your photos end up on the cover.", "Tus fotos acaban en la portada.", "Suas fotos vão para a capa."],
    { popularity: 3, confidence: 2, smarts: 1 },
    ["Stay after class", "Quedarte después de clase", "Ficar depois da aula"],
    ["You learn to develop film by hand.", "Aprendes a revelar carrete a mano.", "Você aprende a revelar filme à mão."],
    { smarts: 3, happiness: 2 }
  );
  E(
    "p3_teen_school_trip", "School", "1f680", [14, 17], "classmate",
    ["School Trip", "Viaje escolar", "Viagem da escola"],
    ["A bus trip to the capital is announced.", "Anuncian un viaje en bus a la capital.", "Anunciam uma viagem de ônibus à capital."],
    ["Go on the trip", "Ir al viaje", "Ir na viagem"],
    ["You see the museums and sneak in one good photo.", "Ves los museos y cuelas una buena foto.", "Você vê os museus e tira uma boa foto."],
    { happiness: 4, smarts: 2, money: -100 },
    ["Stay home", "Quedarte en casa", "Ficar em casa"],
    ["The quiet days are nice, and the stories are not yours.", "Los días tranquilos están bien, y las historias no son tuyas.", "Os dias calmos são bons, e as histórias não são suas."],
    { happiness: 1, money: 50 }
  );
  E(
    "p3_teen_allowance", "Family", "1f4b5", [13, 17], "parent",
    ["Allowance Talk", "Charla de la paga", "Conversa da mesada"],
    ["You need more money and your parents know it.", "Necesitas más dinero y tus padres lo saben.", "Você precisa de mais dinheiro e seus pais sabem."],
    ["Negotiate for chores", "Negociar por tareas", "Negociar por tarefas"],
    ["You get a raise and a longer list.", "Consigues un aumento y una lista más larga.", "Você ganha um aumento e uma lista maior."],
    { money: 80, relationship: 2, stress: 1 },
    ["Accept what you get", "Aceptar lo que te dan", "Aceitar o que recebe"],
    ["It is not much, but the evening stays peaceful.", "No es mucho, pero la noche sigue tranquila.", "Não é muito, mas a noite continua tranquila."],
    { relationship: 2, happiness: 1 }
  );
  E(
    "p3_teen_crush", "Love", "1f48d", [13, 17], "classmate",
    ["A Crush", "Un flechazo", "Uma paixão"],
    ["{first} keeps finding reasons to talk to you.", "{first} sigue encontrando razones para hablarte.", "{first} continua achando motivos para falar com você."],
    ["Say something", "Decir algo", "Dizer algo"],
    ["You stammer, they smile, and the week changes.", "Tartamudeas, sonríen, y la semana cambia.", "Você gagueja, a pessoa sorri, e a semana muda."],
    { relationship: 2, happiness: 4, confidence: 2 },
    ["Say nothing", "No decir nada", "Não dizer nada"],
    ["The moment passes, and you replay it for weeks.", "El momento pasa, y lo repites por semanas.", "O momento passa, e você repete por semanas."],
    { happiness: -2 }
  );
  E(
    "p3_teen_basketball", "School", "1f3c8", [13, 17], "classmate",
    ["Team Tryouts", "Pruebas del equipo", "Testes do time"],
    ["The basketball team posts a tryout sheet.", "El equipo de baloncesto publica una hoja de pruebas.", "O time de basquete publica uma lista de testes."],
    ["Try out", "Hacer las pruebas", "Fazer os testes"],
    ["You make the bench and the coach notices your hustle.", "Entras al banquillo y el entrenador nota tu garra.", "Você entra no banco e o técnico nota sua garra."],
    { health: 2, confidence: 3, popularity: 2 },
    ["Manage the team", "Ser el mánager", "Ser o técnico auxiliar"],
    ["You run the water and the stats, and the team loves you.", "Llevas el agua y las estadísticas, y el equipo te quiere.", "Você cuida da água e das estatísticas, e o time te ama."],
    { friend: 30, popularity: 2, smarts: 1 }
  );
  E(
    "p3_teen_music_lesson", "School", "1f3b9", [13, 17], "parent",
    ["Music Lessons", "Clases de música", "Aulas de música"],
    ["Your parents offer lessons if you pick an instrument.", "Tus padres ofrecen clases si eliges un instrumento.", "Seus pais oferecem aulas se você escolher um instrumento."],
    ["Choose guitar", "Elegir guitarra", "Escolher guitarra"],
    ["Your fingers hurt and then a song appears.", "Te duelen los dedos y luego aparece una canción.", "Seus dedos doem e depois uma música aparece."],
    { confidence: 2, happiness: 3, smarts: 1 },
    ["Choose piano", "Elegir piano", "Escolher piano"],
    ["Both hands finally cooperate and it sounds beautiful.", "Las dos manos por fin cooperan y suena hermoso.", "As duas mãos finalmente cooperam e soa lindo."],
    { smarts: 3, happiness: 2 }
  );
  E(
    "p3_teen_peer_pressure", "Social", "1f3e0", [13, 17], "classmate",
    ["Peer Pressure", "Presión de grupo", "Pressão do grupo"],
    ["{first} passes something around and everyone looks at you.", "{first} pasa algo y todos te miran.", "{first} passa algo e todos olham para você."],
    ["Say no", "Decir que no", "Dizer não"],
    ["It is awkward for a minute, then everyone moves on.", "Es incómodo un minuto, luego todos siguen.", "É estranho por um minuto, depois todos seguem."],
    { confidence: 3, stress: 1, popularity: -1 },
    ["Give in", "Ceder", "Ceder"],
    ["You fit in tonight and regret it tomorrow.", "Encajas esta noche y te arrepientes mañana.", "Você se encaixa esta noite e se arrepende amanhã."],
    { popularity: 2, trouble: 1, happiness: -1 }
  );

  // ---------------------------------------------------------------- young
  E(
    "p3_young_first_apartment", "Life", "1f3e0", [18, 25], "none",
    ["First Apartment", "Primer apartamento", "Primeiro apartamento"],
    ["A tiny studio is available and the landlord is eager.", "Hay un estudio diminuto disponible y el casero está ansioso.", "Um estúdio minúsculo está disponível e o locador está ansioso."],
    ["Sign the lease", "Firmar el contrato", "Assinar o contrato"],
    ["It is small and yours, and that is everything.", "Es pequeño y tuyo, y eso lo es todo.", "É pequeno e seu, e isso é tudo."],
    { happiness: 4, confidence: 2, money: -400, stress: 1 },
    ["Stay with family", "Quedarte con la familia", "Ficar com a família"],
    ["You save money and trade a little independence.", "Ahorras dinero y cambias un poco de independencia.", "Você economiza e troca um pouco de independência."],
    { money: 300, relationship: 1, happiness: -1 }
  );
  E(
    "p3_young_budget_app", "Money", "1f4f1", [18, 25], "none",
    ["Budget App", "App de presupuesto", "App de orçamento"],
    ["The month ends and the money vanished again.", "El mes termina y el dinero desapareció otra vez.", "O mês acaba e o dinheiro sumiu de novo."],
    ["Track every expense", "Registrar cada gasto", "Registrar cada gasto"],
    ["The numbers are ugly, and then they improve.", "Los números son feos, y luego mejoran.", "Os números são feios, e depois melhoram."],
    { money: 200, smarts: 2, stress: -1 },
    ["Guess and hope", "Adivinar y esperar", "Adivinhar e esperar"],
    ["Next month arrives with the same surprise.", "El próximo mes llega con la misma sorpresa.", "O próximo mês chega com a mesma surpresa."],
    { stress: 1, money: -100 }
  );
  E(
    "p3_young_gym_friend", "Social", "1f3c8", [18, 25], "friend",
    ["Workout Buddy", "Compañero de entrenamiento", "Parceiro de treino"],
    ["{first} wants a gym partner to keep them honest.", "{first} quiere un compañero de gimnasio para mantenerse firme.", "{first} quer um parceiro de academia para se manter firme."],
    ["Be the partner", "Ser el compañero", "Ser o parceiro"],
    ["You both show up and both get stronger.", "Los dos aparecen y los dos se hacen más fuertes.", "Os dois aparecem e os dois ficam mais fortes."],
    { health: 3, friend: 40, confidence: 1 },
    ["Train alone", "Entrenar solo", "Treinar sozinho"],
    ["Your schedule is free and the couch is soft.", "Tu horario es libre y el sofá es suave.", "Sua agenda é livre e o sofá é macio."],
    { health: 1, happiness: 1 }
  );
  E(
    "p3_young_concert", "Social", "1f3a4", [18, 25], "friend",
    ["Concert Tickets", "Entradas para el concierto", "Ingressos para o show"],
    ["{first} found tickets for a band you both love.", "{first} encontró entradas para una banda que a ambos les encanta.", "{first} achou ingressos para uma banda que vocês dois amam."],
    ["Buy the tickets", "Comprar las entradas", "Comprar os ingressos"],
    ["The crowd sings louder than the band.", "El público canta más fuerte que la banda.", "A multidão canta mais alto que a banda."],
    { happiness: 5, friend: 40, money: -200 },
    ["Save the money", "Ahorrar el dinero", "Economizar o dinheiro"],
    ["You listen to the album at home and it is not the same.", "Escuchas el álbum en casa y no es lo mismo.", "Você escuta o álbum em casa e não é a mesma coisa."],
    { money: 100, happiness: -1 }
  );
  E(
    "p3_young_volunteer_trip", "Social", "1f3e5", [18, 25], "none",
    ["Volunteer Trip", "Viaje de voluntariado", "Viagem de voluntariado"],
    ["A group is rebuilding homes after a flood.", "Un grupo reconstruye casas tras una inundación.", "Um grupo reconstrói casas após uma enchente."],
    ["Join the trip", "Unirte al viaje", "Entrar na viagem"],
    ["The work is hard and the people are unforgettable.", "El trabajo es duro y la gente es inolvidable.", "O trabalho é duro e as pessoas são inesquecíveis."],
    { happiness: 4, relationship: 2, confidence: 2, money: -100 },
    ["Donate instead", "Donar en su lugar", "Doar em vez disso"],
    ["The money helps and your weekend stays yours.", "El dinero ayuda y tu fin de semana sigue siendo tuyo.", "O dinheiro ajuda e seu fim de semana continua seu."],
    { money: -50, happiness: 1 }
  );
  E(
    "p3_young_burnout", "Work", "1f4bc", [18, 25], "boss",
    ["Burnout", "Agotamiento", "Esgotamento"],
    ["The hours pile up and your weekends disappear.", "Las horas se acumulan y tus fines de semana desaparecen.", "As horas se acumulam e seus fins de semana somem."],
    ["Ask for leave", "Pedir permiso", "Pedir folga"],
    ["Your boss hesitates, then agrees, and you breathe.", "Tu jefe duda, luego acepta, y respiras.", "Seu chefe hesita, depois aceita, e você respira."],
    { stress: -4, health: 2, happiness: 3, perf: -1 },
    ["Push through", "Aguantar", "Aguentar"],
    ["You finish the project and feel hollow.", "Terminas el proyecto y te sientes vacío.", "Você termina o projeto e se sente vazio."],
    { perf: 2, stress: 4, health: -2 }
  );
  E(
    "p3_young_old_car", "Money", "1f697", [18, 25], "none",
    ["Car Trouble", "Problema de coche", "Problema de carro"],
    ["The mechanic says the repair costs more than the car.", "El mecánico dice que la reparación cuesta más que el coche.", "O mecânico diz que o conserto custa mais que o carro."],
    ["Repair it", "Repararlo", "Consertar"],
    ["It runs again, loudly but faithfully.", "Vuelve a andar, ruidoso pero fiel.", "Ele volta a andar, barulhento mas fiel."],
    { money: -900, happiness: 2, stress: -1 },
    ["Sell it for parts", "Venderlo por piezas", "Vender por peças"],
    ["You lose the car and gain a bus pass.", "Pierdes el coche y ganas un abono de bus.", "Você perde o carro e ganha um passe de ônibus."],
    { money: 300, stress: 1, happiness: -1 }
  );
  E(
    "p3_young_blog", "Work", "1f4bb", [18, 25], "none",
    ["Start a Blog", "Abrir un blog", "Abrir um blog"],
    ["You have opinions and a laptop with a blinking cursor.", "Tienes opiniones y un portátil con un cursor parpadeante.", "Você tem opiniões e um laptop com cursor piscando."],
    ["Write the first post", "Escribir el primer post", "Escrever o primeiro post"],
    ["Three people read it, and one of them comments kindly.", "Tres personas lo leen, y una comenta con amabilidad.", "Três pessoas leem, e uma comenta com carinho."],
    { confidence: 2, smarts: 2, happiness: 2 },
    ["Scroll instead", "Hacer scroll", "Rolar o feed"],
    ["The evening disappears into other people's opinions.", "La noche desaparece entre opiniones ajenas.", "A noite some entre opiniões alheias."],
    { happiness: -1 }
  );
  E(
    "p3_young_language_exchange", "Social", "1f4da", [18, 25], "anyone",
    ["Language Exchange", "Intercambio de idiomas", "Intercâmbio de idiomas"],
    ["A meetup pairs you with a stranger learning your language.", "Una quedada te empareja con un desconocido que aprende tu idioma.", "Um encontro te junta com um estranho aprendendo seu idioma."],
    ["Join the exchange", "Unirte al intercambio", "Entrar no intercâmbio"],
    ["You teach one word and learn ten.", "Enseñas una palabra y aprendes diez.", "Você ensina uma palavra e aprende dez."],
    { smarts: 3, friend: 30, happiness: 2 },
    ["Skip it", "Saltártelo", "Pular"],
    ["The evening is quiet and the world stays small.", "La noche es tranquila y el mundo sigue pequeño.", "A noite é calma e o mundo continua pequeno."],
    { happiness: 1 }
  );
  E(
    "p3_young_cooking_class", "Life", "1f37f", [18, 25], "none",
    ["Cooking Class", "Clase de cocina", "Aula de culinária"],
    ["A flyer offers six classes for the price of three.", "Un folleto ofrece seis clases al precio de tres.", "Um panfleto oferece seis aulas pelo preço de três."],
    ["Take the class", "Tomar la clase", "Fazer a aula"],
    ["You learn one dish that becomes your signature.", "Aprendes un plato que se vuelve tu especialidad.", "Você aprende um prato que vira sua especialidade."],
    { smarts: 2, happiness: 3, money: -120 },
    ["Watch videos", "Ver vídeos", "Ver vídeos"],
    ["You learn the theory and burn the garlic.", "Aprendes la teoría y quemas el ajo.", "Você aprende a teoria e queima o alho."],
    { smarts: 1, happiness: 1 }
  );

  // ---------------------------------------------------------------- adult
  E(
    "p3_adult_debt", "Money", "1f4c8", [26, 45], "none",
    ["Debt Pile", "Montaña de deudas", "Monte de dívidas"],
    ["Three cards and one loan all want attention.", "Tres tarjetas y un préstamo piden atención.", "Três cartões e um empréstimo pedem atenção."],
    ["Consolidate", "Consolidar", "Consolidar"],
    ["One payment is easier to face than four.", "Un pago es más fácil de enfrentar que cuatro.", "Um pagamento é mais fácil de encarar que quatro."],
    { money: -300, stress: -3, smarts: 2 },
    ["Pay minimums", "Pagar los mínimos", "Pagar o mínimo"],
    ["It survives another month and the interest grows.", "Sobrevive otro mes y el interés crece.", "Sobrevive outro mês e os juros crescem."],
    { stress: 2, money: -100 }
  );
  E(
    "p3_adult_home_office", "Work", "1f4bb", [26, 45], "boss",
    ["Home Office", "Oficina en casa", "Home office"],
    ["Your back aches and the kitchen table is not a desk.", "Te duele la espalda y la mesa de la cocina no es un escritorio.", "Suas costas doem e a mesa da cozinha não é uma escrivaninha."],
    ["Ask for a setup", "Pedir un equipo", "Pedir um kit"],
    ["The company pays for a real chair and your back thanks you.", "La empresa paga una silla de verdad y tu espalda lo agradece.", "A empresa paga uma cadeira de verdade e suas costas agradecem."],
    { health: 2, perf: 2, stress: -2 },
    ["Buy it yourself", "Comprarlo tú", "Comprar você mesmo"],
    ["The chair is great and the receipt stings.", "La silla es genial y el recibo escuece.", "A cadeira é ótima e o recibo dói."],
    { money: -300, health: 2, happiness: 1 }
  );
  E(
    "p3_adult_pet_vet", "Family", "1f436", [26, 45], "none",
    ["Vet Visit", "Visita al veterinario", "Visita ao veterinário"],
    ["The dog is limping and trying to hide it.", "El perro cojea e intenta disimularlo.", "O cachorro manca e tenta esconder."],
    ["Take them to the vet", "Llevarlo al veterinario", "Levar ao veterinário"],
    ["It is a small strain and the bill is manageable.", "Es un pequeño esguince y la factura es manejable.", "É uma pequena torção e a conta é razoável."],
    { money: -200, happiness: 2, stress: -2 },
    ["Wait a few days", "Esperar unos días", "Esperar alguns dias"],
    ["The limp gets worse and so does the bill.", "La cojera empeora y la factura también.", "A mancada piora e a conta também."],
    { money: -500, stress: 2 }
  );
  E(
    "p3_adult_school_play", "Family", "1f3ac", [26, 45], "child",
    ["School Play", "Obra escolar", "Peça da escola"],
    ["Your child has one line and a huge case of nerves.", "Tu hijo tiene una frase y muchos nervios.", "Seu filho tem uma fala e muitos nervos."],
    ["Attend the play", "Asistir a la obra", "Assistir à peça"],
    ["They deliver the line and find you in the crowd.", "Dicen su frase y te encuentran entre el público.", "Eles dizem a fala e encontram você na plateia."],
    { relationship: 3, happiness: 4 },
    ["Work late instead", "Trabajar hasta tarde", "Trabalhar até tarde"],
    ["The line goes well, and the empty seat is noticed.", "La frase sale bien, y el asiento vacío se nota.", "A fala sai bem, e o assento vazio é notado."],
    { perf: 2, relationship: -3 }
  );
  E(
    "p3_adult_gym_injury", "Life", "1f3c8", [26, 45], "none",
    ["Gym Injury", "Lesión en el gimnasio", "Lesão na academia"],
    ["Your shoulder clicks on the last rep.", "Tu hombro cruje en la última repetición.", "Seu ombro estala na última repetição."],
    ["Rest and recover", "Descansar y recuperarte", "Descansar e recuperar"],
    ["A week off feels long and works.", "Una semana libre se siente larga y funciona.", "Uma semana de folga parece longa e funciona."],
    { health: 2, stress: -1, perf: -1 },
    ["Push through the pain", "Aguantar el dolor", "Aguentar a dor"],
    ["It hurts for months and the gym becomes a memory.", "Duele durante meses y el gimnasio se vuelve un recuerdo.", "Dói por meses e a academia vira memória."],
    { health: -3, happiness: -2 }
  );
  E(
    "p3_adult_networking", "Work", "1f4bc", [26, 45], "coworker",
    ["Follow-Up", "Seguimiento", "Follow-up"],
    ["You met someone useful and the card is in your pocket.", "Conociste a alguien útil y la tarjeta está en tu bolsillo.", "Você conheceu alguém útil e o cartão está no bolso."],
    ["Send the message", "Enviar el mensaje", "Enviar a mensagem"],
    ["They remember you and suggest a project.", "Te recuerdan y sugieren un proyecto.", "Eles lembram de você e sugerem um projeto."],
    { perf: 3, confidence: 2, money: 100 },
    ["Forget it", "Olvidarlo", "Esquecer"],
    ["The card goes through the wash.", "La tarjeta pasa por la lavadora.", "O cartão vai para a lavagem."],
    { happiness: -1 }
  );
  E(
    "p3_adult_meal_prep", "Life", "1f37f", [26, 45], "none",
    ["Meal Prep", "Preparar comidas", "Preparar refeições"],
    ["Sunday afternoon is free and the fridge is empty.", "El domingo por la tarde está libre y la nevera vacía.", "O domingo à tarde está livre e a geladeira vazia."],
    ["Prep for the week", "Preparar la semana", "Preparar a semana"],
    ["The containers line up and the week gets easier.", "Los tuppers se alinean y la semana se hace más fácil.", "Os potes se alinham e a semana fica mais fácil."],
    { health: 2, money: 100, stress: -2 },
    ["Order takeout", "Pedir comida", "Pedir delivery"],
    ["Dinner is instant and the budget notices.", "La cena es instantánea y el presupuesto lo nota.", "O jantar é instantâneo e o orçamento sente."],
    { happiness: 2, money: -80 }
  );
  E(
    "p3_adult_friend_move", "Social", "1f3e0", [26, 45], "friend",
    ["Moving Day", "Día de mudanza", "Dia da mudança"],
    ["{first} is moving and the sofa is heavier than it looks.", "{first} se muda y el sofá pesa más de lo que parece.", "{first} está se mudando e o sofá pesa mais do que parece."],
    ["Help move", "Ayudar con la mudanza", "Ajudar na mudança"],
    ["Your back hurts and the pizza afterward is legendary.", "Te duele la espalda y la pizza de después es legendaria.", "Suas costas doem e a pizza depois é lendária."],
    { friend: 40, relationship: 2, health: -1 },
    ["Be busy", "Estar ocupado", "Estar ocupado"],
    ["The day is free and the friendship cools a little.", "El día es libre y la amistad se enfría un poco.", "O dia é livre e a amizade esfria um pouco."],
    { happiness: 1, friend: -20 }
  );
  E(
    "p3_adult_car_repair", "Money", "1f697", [26, 45], "none",
    ["Car Decision", "Decisión del coche", "Decisão do carro"],
    ["The repair quote is half the car's value.", "El presupuesto de reparación es la mitad del valor del coche.", "O orçamento do conserto é metade do valor do carro."],
    ["Repair and keep", "Reparar y quedártelo", "Consertar e ficar"],
    ["It runs well and you avoid a car payment.", "Anda bien y evitas una cuota de coche.", "Ele anda bem e você evita uma parcela de carro."],
    { money: -1200, stress: 1, happiness: 1 },
    ["Trade it in", "Cambiarlo", "Trocar"],
    ["The new car is quiet and the loan is loud.", "El coche nuevo es silencioso y el préstamo es ruidoso.", "O carro novo é silencioso e o financiamento é barulhento."],
    { money: -2500, happiness: 3, stress: 2 }
  );
  E(
    "p3_adult_meditation", "Life", "1f3e5", [26, 45], "none",
    ["Ten Minutes", "Diez minutos", "Dez minutos"],
    ["An app promises calm in ten minutes a day.", "Una app promete calma en diez minutos al día.", "Um app promete calma em dez minutos por dia."],
    ["Try it", "Probarlo", "Experimentar"],
    ["Your mind wanders, then settles, and the day softens.", "Tu mente divaga, luego se asienta, y el día se suaviza.", "Sua mente divaga, depois assenta, e o dia amolece."],
    { stress: -3, happiness: 2, health: 1 },
    ["Dismiss it", "Descartarlo", "Descartar"],
    ["The notifications keep coming.", "Las notificaciones siguen llegando.", "As notificações continuam chegando."],
    { stress: 1 }
  );
  E(
    "p3_adult_family_dinner", "Family", "1f37f", [26, 45], "lover",
    ["Family Dinner", "Cena familiar", "Jantar em família"],
    ["Everyone is free on the same night, which never happens.", "Todos están libres la misma noche, lo que nunca pasa.", "Todos estão livres na mesma noite, o que nunca acontece."],
    ["Cook at home", "Cocinar en casa", "Cozinhar em casa"],
    ["The kitchen is loud and the table is full.", "La cocina es ruidosa y la mesa está llena.", "A cozinha é barulhenta e a mesa está cheia."],
    { relationship: 3, happiness: 4, money: 50 },
    ["Book a restaurant", "Reservar un restaurante", "Reservar um restaurante"],
    ["Nobody argues about dishes and the food is great.", "Nadie discute por los platos y la comida es genial.", "Ninguém discute sobre pratos e a comida é ótima."],
    { relationship: 2, happiness: 3, money: -150 }
  );
  E(
    "p3_adult_career_course", "Work", "1f4da", [26, 45], "none",
    ["Career Course", "Curso profesional", "Curso profissional"],
    ["A certification could open a new door at work.", "Una certificación podría abrir una nueva puerta en el trabajo.", "Uma certificação pode abrir uma nova porta no trabalho."],
    ["Enroll and study", "Inscribirte y estudiar", "Inscrever-se e estudar"],
    ["The exams are brutal and the promotion follows.", "Los exámenes son brutales y el ascenso llega.", "As provas são brutais e a promoção vem."],
    { smarts: 3, perf: 3, stress: 2, money: -400 },
    ["Skip it", "Saltártelo", "Pular"],
    ["The door stays closed, for now.", "La puerta sigue cerrada, por ahora.", "A porta continua fechada, por enquanto."],
    { happiness: 1 }
  );

  // ---------------------------------------------------------------- middle
  E(
    "p3_mid_retirement_plan", "Money", "1f4c8", [46, 64], "none",
    ["Retirement Math", "Cuentas de la jubilación", "Contas da aposentadoria"],
    ["You finally sit down with the numbers.", "Por fin te sientas con los números.", "Você finalmente senta com os números."],
    ["Make a real plan", "Hacer un plan real", "Fazer um plano real"],
    ["The gap is smaller than feared and fixable.", "La brecha es menor de lo que temías y tiene arreglo.", "A lacuna é menor do que temia e tem conserto."],
    { money: 200, stress: -4, smarts: 2 },
    ["Guess and hope", "Adivinar y esperar", "Adivinhar e esperar"],
    ["The uncertainty stays in the background.", "La incertidumbre se queda en el fondo.", "A incerteza fica no fundo."],
    { stress: 3 }
  );
  E(
    "p3_mid_arthritis", "Life", "1f48a", [46, 64], "none",
    ["Stiff Hands", "Manos rígidas", "Mãos rígidas"],
    ["Opening jars has become a small battle.", "Abrir frascos se ha vuelto una pequeña batalla.", "Abrir potes virou uma pequena batalha."],
    ["See a specialist", "Ver a un especialista", "Ver um especialista"],
    ["The treatment helps and the mornings improve.", "El tratamiento ayuda y las mañanas mejoran.", "O tratamento ajuda e as manhãs melhoram."],
    { health: 3, happiness: 2, money: -200 },
    ["Just live with it", "Solo vivir con ello", "Apenas conviver"],
    ["Some days are fine and some are not.", "Algunos días están bien y otros no.", "Alguns dias são bons e outros não."],
    { health: -2, stress: 1 }
  );
  E(
    "p3_mid_glasses_update", "Life", "1f3e5", [46, 64], "none",
    ["New Frames", "Monturas nuevas", "Armações novas"],
    ["The optician says your prescription changed again.", "El óptico dice que tu graduación cambió otra vez.", "O oculista diz que seu grau mudou de novo."],
    ["Get a new pair", "Comprar unas nuevas", "Comprar um novo"],
    ["The world sharpens and the frames suit you.", "El mundo se afila y las monturas te quedan bien.", "O mundo fica nítido e as armações combinam com você."],
    { smarts: 2, happiness: 2, money: -200 },
    ["Keep the old ones", "Quedarte con las viejas", "Ficar com as antigas"],
    ["You squint through another season.", "Entrecierras los ojos otra temporada.", "Você aperta os olhos por mais uma temporada."],
    { stress: 1, smarts: -1 }
  );
  E(
    "p3_mid_empty_room", "Family", "1f3e0", [46, 64], "child",
    ["Empty Room", "Cuarto vacío", "Quarto vazio"],
    ["The last child moved out and the room is silent.", "El último hijo se mudó y el cuarto está en silencio.", "O último filho saiu e o quarto está silencioso."],
    ["Redecorate", "Redecorar", "Reformar"],
    ["The room becomes a study and the house feels alive.", "El cuarto se vuelve un estudio y la casa se siente viva.", "O quarto vira um escritório e a casa parece viva."],
    { happiness: 3, stress: -2, money: -300 },
    ["Keep it as is", "Dejarlo como está", "Deixar como está"],
    ["The room stays a museum and the silence stays.", "El cuarto sigue siendo un museo y el silencio también.", "O quarto continua um museu e o silêncio também."],
    { happiness: -1, relationship: 1 }
  );
  E(
    "p3_mid_walking_group", "Social", "1f3c8", [46, 64], "friend",
    ["Walking Group", "Grupo de caminatas", "Grupo de caminhada"],
    ["{first} walks every morning and invites you along.", "{first} camina cada mañana y te invita.", "{first} caminha toda manhã e te convida."],
    ["Join the walks", "Unirte a las caminatas", "Entrar nas caminhadas"],
    ["The miles add up and the conversation is better than the exercise.", "Los kilómetros se acumulan y la conversación es mejor que el ejercicio.", "Os quilômetros se acumulam e a conversa é melhor que o exercício."],
    { health: 3, friend: 40, happiness: 3 },
    ["Walk alone", "Caminar solo", "Caminhar sozinho"],
    ["You set your own pace and miss the company.", "Marcas tu propio ritmo y extrañas la compañía.", "Você define seu ritmo e sente falta da companhia."],
    { health: 2, happiness: 1 }
  );
  E(
    "p3_mid_blood_test", "Life", "1f48a", [46, 64], "none",
    ["Blood Test", "Análisis de sangre", "Exame de sangue"],
    ["The lab form has been on the fridge for a month.", "El formulario del laboratorio lleva un mes en la nevera.", "O formulário do laboratório está na geladeira há um mês."],
    ["Go get it done", "Ir a hacerlo", "Ir fazer"],
    ["The results are mostly fine and the worry ends.", "Los resultados están casi bien y la preocupación termina.", "Os resultados estão quase bons e a preocupação acaba."],
    { health: 2, stress: -3 },
    ["Ignore the form", "Ignorar el formulario", "Ignorar o formulário"],
    ["It curls at the edges and so does your peace of mind.", "Se enrolla en los bordes y tu tranquilidad también.", "Ele enruga nas bordas e sua tranquilidade também."],
    { stress: 2 }
  );
  E(
    "p3_mid_old_dog", "Family", "1f436", [46, 64], "none",
    ["Old Dog", "Perro viejo", "Cachorro velho"],
    ["Your old dog sleeps more and climbs the stairs slowly.", "Tu perro viejo duerme más y sube las escaleras despacio.", "Seu cachorro velho dorme mais e sobe as escadas devagar."],
    ["Comfort and care", "Cuidarlo y consentirlo", "Cuidar e mimar"],
    ["The vet helps and the tail still wags.", "El veterinario ayuda y la cola sigue moviéndose.", "O veterinário ajuda e o rabo ainda abana."],
    { money: -200, happiness: 3, stress: -1 },
    ["Wait and see", "Esperar a ver", "Esperar para ver"],
    ["Some days are good and some are harder.", "Algunos días son buenos y otros más duros.", "Alguns dias são bons e outros mais difíceis."],
    { happiness: -1, stress: 1 }
  );
  E(
    "p3_mid_photography", "Life", "1f4f7", [46, 64], "none",
    ["Real Camera", "Cámara de verdad", "Câmera de verdade"],
    ["Your phone photos are fine, but you want more.", "Las fotos del móvil están bien, pero quieres más.", "As fotos do celular são boas, mas você quer mais."],
    ["Buy a camera", "Comprar una cámara", "Comprar uma câmera"],
    ["You learn light and the photos change completely.", "Aprendes la luz y las fotos cambian por completo.", "Você aprende a luz e as fotos mudam completamente."],
    { happiness: 3, smarts: 2, money: -600 },
    ["Use the phone", "Usar el móvil", "Usar o celular"],
    ["The photos stay convenient and a little flat.", "Las fotos siguen siendo cómodas y algo planas.", "As fotos continuam práticas e um pouco chapadas."],
    { happiness: 1 }
  );
  E(
    "p3_mid_volunteer_board", "Social", "1f4bc", [46, 64], "anyone",
    ["Board Invitation", "Invitación a la junta", "Convite para a diretoria"],
    ["A local charity asks you to join its board.", "Una organización local te pide unirte a su junta.", "Uma instituição local pede para você entrar na diretoria."],
    ["Join the board", "Unirte a la junta", "Entrar na diretoria"],
    ["Your experience matters and the meetings are useful.", "Tu experiencia importa y las reuniones son útiles.", "Sua experiência importa e as reuniões são úteis."],
    { confidence: 3, relationship: 2, stress: 2 },
    ["Decline", "Rechazar", "Recusar"],
    ["Your evenings stay free and the charity understands.", "Tus noches siguen libres y la organización lo entiende.", "Suas noites continuam livres e a instituição entende."],
    { stress: -1, happiness: 1 }
  );
  E(
    "p3_mid_travel_alone", "Life", "1f680", [46, 64], "none",
    ["Travel Alone", "Viajar solo", "Viajar sozinho"],
    ["A solo trip is cheaper and scarier than a group tour.", "Un viaje solo es más barato y más aterrador que un tour grupal.", "Uma viagem sozinho é mais barata e assustadora que um grupo."],
    ["Go solo", "Ir solo", "Ir sozinho"],
    ["You get lost, meet strangers and love the freedom.", "Te pierdes, conoces extraños y amas la libertad.", "Você se perde, conhece estranhos e ama a liberdade."],
    { happiness: 5, confidence: 3, money: -1200 },
    ["Join a group", "Unirte a un grupo", "Entrar em um grupo"],
    ["The schedule is fixed and the explanations are endless.", "El horario es fijo y las explicaciones interminables.", "O horário é fixo e as explicações são intermináveis."],
    { happiness: 2, smarts: 1, money: -800 }
  );
  E(
    "p3_mid_grandkid_school", "Family", "1f3eb", [46, 64], "child",
    ["Grandparent Day", "Día de los abuelos", "Dia dos avós"],
    ["The school invites grandparents for an afternoon.", "La escuela invita a los abuelos una tarde.", "A escola convida os avós para uma tarde."],
    ["Go and visit", "Ir de visita", "Ir visitar"],
    ["The classroom is chaos and your grandchild is proud.", "El aula es un caos y tu nieto está orgulloso.", "A sala é um caos e seu neto está orgulhoso."],
    { relationship: 3, happiness: 4 },
    ["Send a gift", "Enviar un regalo", "Enviar um presente"],
    ["The gift is lovely and the empty chair is not.", "El regalo es precioso y la silla vacía no.", "O presente é lindo e a cadeira vazia não."],
    { money: -50, relationship: -1 }
  );
  E(
    "p3_mid_sleep_apnea", "Life", "1f3e5", [46, 64], "none",
    ["Sleep Study", "Estudio del sueño", "Estudo do sono"],
    ["You snore loudly and wake up exhausted.", "Roncas fuerte y despiertas agotado.", "Você ronca alto e acorda exausto."],
    ["Do the study", "Hacer el estudio", "Fazer o estudo"],
    ["The machine is strange and the sleep is deep again.", "La máquina es extraña y el sueño es profundo otra vez.", "A máquina é estranha e o sono é profundo de novo."],
    { health: 4, happiness: 2, stress: -2, money: -300 },
    ["Ignore the snoring", "Ignorar los ronquidos", "Ignorar o ronco"],
    ["The mornings stay foggy and the coffee does not help.", "Las mañanas siguen nubladas y el café no ayuda.", "As manhãs continuam nubladas e o café não ajuda."],
    { health: -2, stress: 2 }
  );
  E(
    "p3_mid_hobby_wood", "Life", "1f527", [46, 64], "none",
    ["Woodworking", "Carpintería", "Marcenaria"],
    ["A neighbor offers to teach you in their garage.", "Un vecino se ofrece a enseñarte en su garaje.", "Um vizinho oferece ensinar você na garagem dele."],
    ["Learn the craft", "Aprender el oficio", "Aprender o ofício"],
    ["You build a crooked shelf and cannot stop smiling.", "Construyes una estantería torcida y no puedes dejar de sonreír.", "Você constrói uma estante torta e não para de sorrir."],
    { happiness: 3, confidence: 2, smarts: 1 },
    ["Pass", "Pasar", "Passar"],
    ["The garage stays closed and the evenings stay quiet.", "El garaje sigue cerrado y las noches siguen tranquilas.", "A garagem continua fechada e as noites calmas."],
    { happiness: 1 }
  );
  E(
    "p3_mid_friend_divorce", "Social", "1f494", [46, 64], "friend",
    ["A Friend's Divorce", "El divorcio de un amigo", "O divórcio de um amigo"],
    ["{first} calls late and the voice says everything.", "{first} llama tarde y la voz lo dice todo.", "{first} liga tarde e a voz diz tudo."],
    ["Listen and support", "Escuchar y apoyar", "Ouvir e apoiar"],
    ["You stay on the phone until dawn.", "Te quedas al teléfono hasta el amanecer.", "Você fica no telefone até o amanhecer."],
    { friend: 40, relationship: 2, happiness: -1 },
    ["Keep your distance", "Mantener distancia", "Manter distância"],
    ["The friendship drifts and the silence grows.", "La amistad se distancia y el silencio crece.", "A amizade se afasta e o silêncio cresce."],
    { friend: -20, happiness: 1 }
  );

  // ---------------------------------------------------------------- senior
  E(
    "p3_senior_tech", "Life", "1f4f1", [65, 100], "grandchild",
    ["Smartphone Help", "Ayuda con el móvil", "Ajuda com o celular"],
    ["{first} offers to set up your phone properly.", "{first} se ofrece a configurar bien tu teléfono.", "{first} oferece configurar seu celular direitinho."],
    ["Learn with them", "Aprender con ellos", "Aprender com eles"],
    ["Video calls become easy and the family is closer.", "Las videollamadas se vuelven fáciles y la familia está más cerca.", "As videochamadas ficam fáceis e a família fica mais perto."],
    { smarts: 3, happiness: 3, relationship: 2 },
    ["Stay with what you know", "Seguir con lo que conoces", "Ficar com o que conhece"],
    ["The phone stays a mystery and the calls stay rare.", "El teléfono sigue siendo un misterio y las llamadas siguen raras.", "O celular continua um mistério e as ligações raras."],
    { happiness: -1 }
  );
  E(
    "p3_senior_walking", "Life", "1f3c8", [65, 100], "none",
    ["Daily Walk", "Caminata diaria", "Caminhada diária"],
    ["The doctor says a walk a day would help everything.", "El médico dice que una caminata al día ayudaría a todo.", "O médico diz que uma caminhada por dia ajudaria tudo."],
    ["Walk every morning", "Caminar cada mañana", "Caminhar toda manhã"],
    ["The route gets easier and the neighborhood notices.", "La ruta se hace más fácil y el barrio se da cuenta.", "A rota fica mais fácil e o bairro percebe."],
    { health: 3, happiness: 2, popularity: 1 },
    ["Rest instead", "Descansar", "Descansar"],
    ["The chair is comfortable and the stairs get harder.", "La silla es cómoda y las escaleras se hacen más difíciles.", "A cadeira é confortável e as escadas ficam mais difíceis."],
    { health: -2, happiness: 1 }
  );
  E(
    "p3_senior_puzzle", "Life", "1f9e9", [65, 100], "friend",
    ["A Thousand Pieces", "Mil piezas", "Mil peças"],
    ["{first} brings a huge puzzle and a pot of tea.", "{first} trae un puzzle enorme y una tetera.", "{first} traz um quebra-cabeça enorme e um bule de chá."],
    ["Work on it together", "Hacerlo juntos", "Montar juntos"],
    ["The edges come first and the afternoon disappears.", "Los bordes van primero y la tarde desaparece.", "As bordas vêm primeiro e a tarde some."],
    { smarts: 2, friend: 40, happiness: 3 },
    ["Save it for later", "Guardarlo para luego", "Guardar para depois"],
    ["The box sits on the table, promising nothing.", "La caja se queda en la mesa, sin prometer nada.", "A caixa fica na mesa, sem prometer nada."],
    { happiness: 1 }
  );
  E(
    "p3_senior_church", "Social", "26ea", [65, 100], "friend",
    ["Sunday Company", "Compañía dominical", "Companhia de domingo"],
    ["{first} asks if you want to sit together on Sunday.", "{first} pregunta si quieres sentarte juntos el domingo.", "{first} pergunta se você quer sentar junto no domingo."],
    ["Go together", "Ir juntos", "Ir juntos"],
    ["The service is familiar and the conversation afterward is warm.", "El servicio es familiar y la conversación de después es cálida.", "O culto é familiar e a conversa depois é calorosa."],
    { friend: 40, happiness: 3, relationship: 1 },
    ["Stay home", "Quedarte en casa", "Ficar em casa"],
    ["The morning is slow and the house is quiet.", "La mañana es lenta y la casa está callada.", "A manhã é lenta e a casa está silenciosa."],
    { happiness: 1, stress: -1 }
  );
  E(
    "p3_senior_doctor", "Life", "1f48a", [65, 100], "none",
    ["Doctor's Orders", "Órdenes del médico", "Ordens do médico"],
    ["The doctor writes a list and taps the paper meaningfully.", "El médico escribe una lista y golpea el papel con intención.", "O médico escreve uma lista e bate no papel com intenção."],
    ["Follow the advice", "Seguir el consejo", "Seguir o conselho"],
    ["The numbers improve and you feel steadier.", "Los números mejoran y te sientes más estable.", "Os números melhoram e você se sente mais estável."],
    { health: 3, stress: -2, happiness: 1 },
    ["Do your own thing", "Hacer lo que quieras", "Fazer do seu jeito"],
    ["You feel free until the next appointment.", "Te sientes libre hasta la próxima cita.", "Você se sente livre até a próxima consulta."],
    { health: -2, happiness: 2 }
  );
  E(
    "p3_senior_family_call", "Family", "1f4f1", [65, 100], "child",
    ["Family Call", "Llamada familiar", "Ligação da família"],
    ["The phone rings and it is your child with news.", "Suena el teléfono y es tu hijo con noticias.", "O telefone toca e é seu filho com notícias."],
    ["Call back right away", "Devolver la llamada enseguida", "Retornar na hora"],
    ["The news is good and the call lasts an hour.", "La noticia es buena y la llamada dura una hora.", "A notícia é boa e a ligação dura uma hora."],
    { relationship: 3, happiness: 4 },
    ["Call later", "Llamar luego", "Ligar depois"],
    ["The moment passes and the news feels older.", "El momento pasa y la noticia se siente más vieja.", "O momento passa e a notícia parece mais velha."],
    { happiness: -1 }
  );
  E(
    "p3_senior_downsizing_photos", "Life", "1f4f7", [65, 100], "none",
    ["Boxes of Photos", "Cajas de fotos", "Caixas de fotos"],
    ["A closet holds fifty years of pictures.", "Un armario guarda cincuenta años de fotos.", "Um armário guarda cinquenta anos de fotos."],
    ["Digitize them", "Digitalizarlas", "Digitalizar"],
    ["The family gets the whole archive in a link.", "La familia recibe todo el archivo en un enlace.", "A família recebe todo o arquivo em um link."],
    { happiness: 3, relationship: 2, money: -150 },
    ["Keep the boxes", "Guardar las cajas", "Guardar as caixas"],
    ["The boxes stay safe and unseen.", "Las cajas siguen seguras y sin verse.", "As caixas continuam seguras e invisíveis."],
    { happiness: 1 }
  );
  E(
    "p3_senior_legacy", "Life", "1f4dd", [65, 100], "grandchild",
    ["Letters to Keep", "Cartas para guardar", "Cartas para guardar"],
    ["{first} asks what you want to be remembered for.", "{first} pregunta por qué quieres ser recordado.", "{first} pergunta por que você quer ser lembrado."],
    ["Write letters", "Escribir cartas", "Escrever cartas"],
    ["Each letter is short, honest and worth keeping.", "Cada carta es corta, honesta y digna de guardar.", "Cada carta é curta, honesta e digna de guardar."],
    { happiness: 5, relationship: 3, smarts: 1 },
    ["Say it out loud", "Decirlo en voz alta", "Dizer em voz alta"],
    ["The words are heard and remembered.", "Las palabras se escuchan y se recuerdan.", "As palavras são ouvidas e lembradas."],
    { happiness: 4, relationship: 2 }
  );
})();
