/*! Everlife Events — extra pack 1 (60). window.EVERLIFE_EVENTS */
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
    "p1_child_tooth_fairy", "Family", "1f9f8", [5, 8], "parent",
    ["A Wobbly Tooth", "Un diente flojo", "Um dente mole"],
    ["It hangs by a thread and you can feel it every time you chew.", "Cuelga de un hilo y lo sientes cada vez que masticas.", "Está pendurado por um fio e você sente a cada mastigada."],
    ["Pull it out", "Arrancarlo", "Arrancar"],
    ["One quick yank and a coin appears under the pillow.", "Un tirón rápido y aparece una moneda bajo la almohada.", "Um puxão rápido e uma moeda aparece sob o travesseiro."],
    { happiness: 3, money: 40, confidence: 2 },
    ["Wait for it", "Esperar", "Esperar"],
    ["It falls out at breakfast, right into your cereal.", "Se cae en el desayuno, justo en tu cereal.", "Cai no café da manhã, bem no seu cereal."],
    { happiness: 2, stress: 2 }
  );
  E(
    "p1_child_lemonade", "Money", "1f4b0", [6, 10], "none",
    ["Lemonade Stand", "Puesto de limonada", "Banca de limonada"],
    ["A hot afternoon and an empty pitcher on the sidewalk.", "Una tarde calurosa y una jarra vacía en la acera.", "Uma tarde quente e uma jarra vazia na calçada."],
    ["Set up a stand", "Montar un puesto", "Montar uma banca"],
    ["Neighbors line up and the coins pile up fast.", "Los vecinos hacen fila y las monedas se acumulan rápido.", "Os vizinhos fazem fila e as moedas se acumulam rápido."],
    { money: 90, popularity: 2, confidence: 2 },
    ["Drink it yourself", "Bebértela tú", "Beber você mesmo"],
    ["It is the best lemonade you have ever made.", "Es la mejor limonada que has hecho.", "É a melhor limonada que você já fez."],
    { happiness: 4, health: 1 }
  );
  E(
    "p1_child_treehouse", "Life", "1f3e0", [7, 10], "friend",
    ["The Treehouse", "La casa del árbol", "A casa na árvore"],
    ["{first} says a real base needs walls, a rope and a secret password.", "{first} dice que una base de verdad necesita paredes, una cuerda y una contraseña secreta.", "{first} diz que uma base de verdade precisa de paredes, corda e uma senha secreta."],
    ["Build it together", "Construirla juntos", "Construir juntos"],
    ["By sunset the fort is standing and you are best friends forever.", "Al atardecer el fuerte está en pie y son mejores amigos para siempre.", "Ao pôr do sol o forte está de pé e vocês são melhores amigos para sempre."],
    { friend: 50, happiness: 4, confidence: 2 },
    ["Abandon the plan", "Abandonar el plan", "Abandonar o plano"],
    ["{first} finds other friends to build with.", "{first} encuentra otros amigos con quienes construir.", "{first} encontra outros amigos para construir."],
    { happiness: -2, relationship: -2 }
  );
  E(
    "p1_child_school_photo", "School", "1f4f7", [6, 10], "teacher",
    ["School Photo", "Foto escolar", "Foto da escola"],
    ["Everyone has to smile on the count of three.", "Todos tienen que sonreír a la de tres.", "Todos precisam sorrir na contagem de três."],
    ["Perfect smile", "Sonrisa perfecta", "Sorriso perfeito"],
    ["The photo makes the hallway display and your family frames it.", "La foto acaba en el corcho del pasillo y tu familia la enmarca.", "A foto vai para o mural do corredor e sua família a emoldura."],
    { popularity: 2, confidence: 2 },
    ["Goofy face", "Cara graciosa", "Cara engraçada"],
    ["The class laughs, but the teacher is not amused.", "La clase se ríe, pero a la profesora no le hace gracia.", "A turma ri, mas a professora não acha graça."],
    { popularity: 3, happiness: 2 }
  );
  E(
    "p1_child_fire_drill", "School", "1f3eb", [6, 10], "teacher",
    ["Fire Drill", "Simulacro de incendio", "Simulado de incêndio"],
    ["The alarm blares and the class spills into the yard.", "La alarma suena y la clase sale al patio.", "O alarme toca e a turma se espalha pelo pátio."],
    ["Follow the line", "Seguir la fila", "Seguir a fila"],
    ["You reach the meeting point first and feel oddly proud.", "Llegas primero al punto de encuentro y te sientes raro de orgullo.", "Você chega primeiro ao ponto de encontro e se sente estranhamente orgulhoso."],
    { smarts: 2, confidence: 1 },
    ["Panic and run", "Entrar en pánico y correr", "Entrar em pânico e correr"],
    ["A teacher grabs your collar before you reach the gate.", "Una profesora te agarra del cuello antes de llegar a la puerta.", "Uma professora segura sua gola antes de você chegar ao portão."],
    { stress: 4, happiness: -2 }
  );
  E(
    "p1_child_sleepover", "Social", "1f3e0", [7, 10], "friend",
    ["Sleepover", "Noche de pijamas", "Noite do pijama"],
    ["{first} invites you over, and the snacks are already out.", "{first} te invita a su casa y los snacks ya están listos.", "{first} te chama para dormir na casa dele e os petiscos já estão prontos."],
    ["Stay up all night", "Quedarte despierto toda la noche", "Ficar acordado a noite toda"],
    ["You trade secrets until sunrise and never stop laughing.", "Intercambian secretos hasta el amanecer y no paran de reír.", "Vocês trocam segredos até o amanhecer e não param de rir."],
    { friend: 40, happiness: 5, health: -2 },
    ["Sleep early", "Dormir temprano", "Dormir cedo"],
    ["You are the only one rested at breakfast.", "Eres el único descansado en el desayuno.", "Você é o único descansado no café da manhã."],
    { health: 2, happiness: 1 }
  );
  E(
    "p1_child_chores", "Family", "1f4dd", [6, 10], "parent",
    ["Chore Chart", "Tabla de tareas", "Quadro de tarefas"],
    ["A list of chores appears on the fridge with a marker.", "Una lista de tareas aparece en la nevera con un rotulador.", "Uma lista de tarefas aparece na geladeira com uma caneta."],
    ["Do them all", "Hacerlas todas", "Fazer todas"],
    ["The house shines and your allowance feels well earned.", "La casa brilla y tu paga se siente bien ganada.", "A casa brilha e sua mesada parece bem merecida."],
    { money: 60, relationship: 3, happiness: 1 },
    ["Hide the list", "Esconder la lista", "Esconder a lista"],
    ["It turns up again, and so does a lecture.", "Aparece otra vez, y también un sermón.", "Ela reaparece, e um sermão também."],
    { happiness: 1, relationship: -3, stress: 2 }
  );
  E(
    "p1_child_zoo", "Family", "1f436", [4, 9], "parent",
    ["Zoo Day", "Día del zoo", "Dia do zoológico"],
    ["The bus drops you at the gates and the map looks enormous.", "El autobús te deja en la entrada y el mapa parece enorme.", "O ônibus te deixa no portão e o mapa parece enorme."],
    ["See the big cats", "Ver los grandes felinos", "Ver os grandes felinos"],
    ["A lion yawns three feet away and time stops.", "Un león bosteza a un metro y el tiempo se detiene.", "Um leão boceja a um metro e o tempo para."],
    { happiness: 4, smarts: 1 },
    ["Visit the petting zoo", "Visitar el zoo de contacto", "Visitar o zoo de contato"],
    ["A goat eats your sleeve and you cannot stop grinning.", "Una cabra te come la manga y no puedes dejar de sonreír.", "Uma cabra come sua manga e você não consegue parar de sorrir."],
    { happiness: 3, confidence: 1 }
  );
  E(
    "p1_child_lost_mitten", "Life", "1f9f8", [4, 8], "parent",
    ["Lost Mitten", "Mitón perdido", "Luva perdida"],
    ["One mitten is gone and the wind is biting.", "Falta un mitón y el viento muerde.", "Uma luva sumiu e o vento está mordendo."],
    ["Search everywhere", "Buscar por todas partes", "Procurar em todo lugar"],
    ["You find it in the snowbank, soaked but saved.", "Lo encuentras en el montón de nieve, empapado pero salvado.", "Você acha na pilha de neve, encharcada mas salva."],
    { happiness: 2, confidence: 1 },
    ["Borrow a spare", "Pedir uno de repuesto", "Pegar uma reserva"],
    ["The spare is two sizes too big and you feel silly.", "El de repuesto es dos tallas más grande y te sientes tonto.", "A reserva é dois números maior e você se sente bobo."],
    { happiness: -1, stress: 1 }
  );
  E(
    "p1_child_drawing_contest", "School", "1f3a8", [6, 10], "teacher",
    ["Drawing Contest", "Concurso de dibujo", "Concurso de desenho"],
    ["The art teacher tapes a blank sheet to every desk.", "La profesora de arte pega una hoja en blanco en cada pupitre.", "A professora de arte cola uma folha em branco em cada carteira."],
    ["Draw a dragon", "Dibujar un dragón", "Desenhar um dragão"],
    ["The dragon fills the page and wins second place.", "El dragón llena la página y gana el segundo premio.", "O dragão preenche a página e ganha o segundo lugar."],
    { popularity: 2, confidence: 3, happiness: 2 },
    ["Draw a stick figure", "Dibujar un monigote", "Desenhar um boneco de palito"],
    ["It is honest, at least, and the class giggles.", "Es honesto, al menos, y la clase se ríe.", "É honesto, pelo menos, e a turma dá risada."],
    { happiness: 1 }
  );
  E(
    "p1_child_new_bike", "Life", "1f6b2", [5, 9], "parent",
    ["New Bike", "Bicicleta nueva", "Bicicleta nova"],
    ["A shiny bike waits by the door with training wheels still on.", "Una bicicleta brillante espera junto a la puerta con las rueditas puestas.", "Uma bicicleta brilhante espera na porta com as rodinhas ainda."],
    ["Ride without training wheels", "Montar sin rueditas", "Pedalar sem rodinhas"],
    ["You wobble, then fly, and the whole street cheers.", "Tambaleas, luego vuelas, y toda la calle aplaude.", "Você cambaleia, depois voa, e a rua inteira aplaude."],
    { health: 2, confidence: 3, happiness: 4 },
    ["Keep them on a while", "Dejarlas puestas un tiempo", "Deixar por um tempo"],
    ["You feel safe and steady, and that is fine too.", "Te sientes seguro y firme, y eso también está bien.", "Você se sente seguro e firme, e isso também é bom."],
    { happiness: 1, confidence: 1 }
  );
  E(
    "p1_child_flu_shot", "Life", "1f48a", [5, 10], "parent",
    ["Flu Shot", "Vacuna de la gripe", "Vacina da gripe"],
    ["The clinic smells like antiseptic and the needle is tiny.", "La clínica huele a antiséptico y la aguja es diminuta.", "A clínica cheira a antisséptico e a agulha é minúscula."],
    ["Take it bravely", "Ponerla con valentía", "Tomar com coragem"],
    ["It barely pinches and you get a sticker.", "Apenas pica y te dan una pegatina.", "Quase não dói e você ganha um adesivo."],
    { health: 3, confidence: 2 },
    ["Cry and hide", "Llorar y esconderte", "Chorar e se esconder"],
    ["It takes three nurses and a lollipop.", "Hacen falta tres enfermeras y una piruleta.", "São necessárias três enfermeiras e um pirulito."],
    { health: 2, happiness: -1, stress: 2 }
  );

  // ---------------------------------------------------------------- teen
  E(
    "p1_teen_detention", "School", "1f4dd", [13, 17], "teacher",
    ["Detention", "Retención", "Detenção"],
    ["You talk too much in class and the teacher writes your name on the board.", "Hablas demasiado en clase y la profesora escribe tu nombre en la pizarra.", "Você fala demais na aula e a professora escreve seu nome no quadro."],
    ["Serve it quietly", "Cumplirla en silencio", "Cumpri-la em silêncio"],
    ["An hour of silence ends with a dull headache and a clean slate.", "Una hora de silencio acaba con dolor de cabeza y la hoja limpia.", "Uma hora de silêncio termina com dor de cabeça e ficha limpa."],
    { trouble: -1, stress: 2, smarts: 1 },
    ["Skip it", "Saltarla", "Pular"],
    ["The empty seat is noticed, and the trouble doubles.", "El asiento vacío se nota, y el problema se duplica.", "O assento vazio é notado, e o problema dobra."],
    { trouble: 1, happiness: 2, stress: 3 }
  );
  E(
    "p1_teen_driving_test", "Life", "1f697", [16, 17], "none",
    ["Driving Test", "Examen de conducir", "Exame de direção"],
    ["The examiner has a clipboard and zero sense of humor.", "El examinador tiene una libreta y cero sentido del humor.", "O examinador tem uma prancheta e zero senso de humor."],
    ["Practice for weeks", "Practicar durante semanas", "Praticar por semanas"],
    ["Parallel parking goes perfectly and you get the license.", "El estacionamiento sale perfecto y apruebas.", "O estacionamento sai perfeito e você é aprovado."],
    { confidence: 3, smarts: 2, happiness: 2 },
    ["Wing it", "Improvisar", "Improvisar"],
    ["You stall at the first light and the examiner sighs.", "Se te cala el motor en el primer semáforo y el examinador suspira.", "O carro morre no primeiro semáforo e o examinador suspira."],
    { stress: 3, confidence: -2 }
  );
  E(
    "p1_teen_prom", "Social", "1f48d", [16, 17], "classmate",
    ["Prom Night", "Noche de graduación", "Noite de formatura"],
    ["The gym is dressed in lights and everyone is nervous.", "El gimnasio está vestido de luces y todos están nerviosos.", "O ginásio está enfeitado com luzes e todos estão nervosos."],
    ["Go all out", "Ir a por todo", "Ir com tudo"],
    ["You dance badly and laugh all night, and nobody cares.", "Bailas mal y ríes toda la noche, y a nadie le importa.", "Você dança mal e ri a noite toda, e ninguém se importa."],
    { popularity: 3, happiness: 5, money: -150 },
    ["Skip it", "Saltártela", "Pular"],
    ["You stay home and the silence feels louder than the music.", "Te quedas en casa y el silencio suena más fuerte que la música.", "Você fica em casa e o silêncio parece mais alto que a música."],
    { happiness: -3, money: 0 }
  );
  E(
    "p1_teen_cashier", "Money", "1f4b5", [15, 17], "none",
    ["Weekend Job", "Trabajo de fin de semana", "Trabalho de fim de semana"],
    ["The corner shop needs a cashier and the sign is handwritten.", "La tienda de la esquina busca cajero y el cartel está escrito a mano.", "A loja da esquina precisa de caixa e o cartaz é escrito à mão."],
    ["Take the job", "Aceptar el trabajo", "Aceitar o emprego"],
    ["You learn the register fast and your first paycheck feels huge.", "Aprendes rápido la caja y tu primer sueldo te parece enorme.", "Você aprende rápido o caixa e seu primeiro salário parece enorme."],
    { money: 200, confidence: 2, stress: 2 },
    ["Focus on school", "Centrarte en la escuela", "Focar na escola"],
    ["Your grades tick up, and the shop hires someone else.", "Tus notas suben, y la tienda contrata a otra persona.", "Suas notas sobem, e a loja contrata outra pessoa."],
    { smarts: 3, happiness: 1 }
  );
  E(
    "p1_teen_science_fair", "School", "1f52c", [13, 17], "teacher",
    ["Science Fair", "Feria de ciencias", "Feira de ciências"],
    ["A volcano is too boring, so you need a real idea.", "Un volcán es muy aburrido, así que necesitas una idea real.", "Um vulcão é chato demais, então você precisa de uma ideia de verdade."],
    ["Build a real project", "Construir un proyecto real", "Construir um projeto real"],
    ["Your water filter works and the judges take notes.", "Tu filtro de agua funciona y los jueces toman notas.", "Seu filtro de água funciona e os juízes tomam notas."],
    { smarts: 4, popularity: 2, confidence: 2 },
    ["Copy an old project", "Copiar un proyecto viejo", "Copiar um projeto antigo"],
    ["A judge recognizes it and asks uncomfortable questions.", "Un juez lo reconoce y hace preguntas incómodas.", "Um juiz reconhece e faz perguntas desconfortáveis."],
    { trouble: 1, stress: 2, smarts: -1 }
  );
  E(
    "p1_teen_debate", "School", "1f3ad", [14, 17], "teacher",
    ["Debate Club", "Club de debate", "Clube de debate"],
    ["The captain needs one more voice on the team.", "El capitán necesita una voz más en el equipo.", "O capitão precisa de mais uma voz no time."],
    ["Join and speak", "Unirte y hablar", "Entrar e falar"],
    ["Your argument lands and the room actually claps.", "Tu argumento aterriza y la sala de verdad aplaude.", "Seu argumento acerta e a sala de verdade aplaude."],
    { smarts: 3, confidence: 3, popularity: 1 },
    ["Just watch", "Solo mirar", "Só assistir"],
    ["You learn a lot from the bench.", "Aprendes mucho desde el banquillo.", "Você aprende muito do banco."],
    { smarts: 2, happiness: 1 }
  );
  E(
    "p1_teen_theater", "School", "1f3ac", [14, 17], "teacher",
    ["School Play", "Obra escolar", "Peça da escola"],
    ["Auditions are after class and the list is short.", "Las audiciones son después de clase y la lista es corta.", "As audições são depois da aula e a lista é curta."],
    ["Audition for the lead", "Audicionar para el papel principal", "Fazer teste para o papel principal"],
    ["You forget one line, improvise, and the director smiles.", "Olvidas una frase, improvisas, y el director sonríe.", "Você esquece uma fala, improvisa, e o diretor sorri."],
    { confidence: 3, popularity: 3, happiness: 3 },
    ["Work backstage", "Trabajar entre bastidores", "Trabalhar nos bastidores"],
    ["The sets look great and the cast thanks you by name.", "Los decorados quedan geniales y el elenco te agradece por tu nombre.", "Os cenários ficam ótimos e o elenco agradece pelo seu nome."],
    { smarts: 2, friend: 30, happiness: 2 }
  );
  E(
    "p1_teen_video_game", "Social", "1f3b8", [13, 17], "friend",
    ["Game Tournament", "Torneo de videojuegos", "Torneio de videogame"],
    ["{first} signs you both up and the bracket is brutal.", "{first} los inscribe a los dos y el cuadro es brutal.", "{first} inscreve vocês dois e a chave é brutal."],
    ["Play to win", "Jugar para ganar", "Jogar para ganhar"],
    ["You clutch the final round and the room erupts.", "Ganas la ronda final y la sala estalla.", "Você vence a rodada final e a sala explode."],
    { popularity: 3, happiness: 4, confidence: 2 },
    ["Play for fun", "Jugar por diversión", "Jogar por diversão"],
    ["You lose early but the pizza afterward is worth it.", "Pierdes pronto pero la pizza de después vale la pena.", "Você perde cedo mas a pizza depois vale a pena."],
    { friend: 30, happiness: 3 }
  );
  E(
    "p1_teen_sneak_out", "Family", "1f3e0", [14, 17], "parent",
    ["Sneaking Out", "Escaparte de noche", "Sair escondido"],
    ["The house is quiet and the window is right there.", "La casa está en silencio y la ventana está justo ahí.", "A casa está silenciosa e a janela está bem ali."],
    ["Climb out", "Salir por la ventana", "Sair pela janela"],
    ["The night air is electric until a porch light clicks on.", "El aire nocturno es eléctrico hasta que se enciende una luz del porche.", "O ar da noite é elétrico até uma luz da varanda acender."],
    { happiness: 3, trouble: 1, stress: 3, relationship: -2 },
    ["Stay in", "Quedarte", "Ficar"],
    ["You hear the front door lock and feel weirdly relieved.", "Oyes cerrar la puerta principal y sientes un alivio raro.", "Você ouve a porta da frente trancar e sente um alívio estranho."],
    { relationship: 2, happiness: 1 }
  );
  E(
    "p1_teen_hair_dye", "Life", "1f3a8", [13, 17], "none",
    ["Hair Dye", "Tinte de pelo", "Tinta de cabelo"],
    ["A box of dye promises a whole new you.", "Una caja de tinte promete un yo completamente nuevo.", "Uma caixa de tinta promete um você totalmente novo."],
    ["Go for it", "Hacerlo", "Fazer"],
    ["The color is louder than expected, and you love it.", "El color es más llamativo de lo esperado, y te encanta.", "A cor é mais chamativa do que o esperado, e você ama."],
    { confidence: 3, popularity: 2, happiness: 3 },
    ["Keep it natural", "Mantenerlo natural", "Manter natural"],
    ["You save the money and avoid a lecture.", "Ahorras el dinero y evitas un sermón.", "Você economiza o dinheiro e evita um sermão."],
    { happiness: 1, money: 10 }
  );
  E(
    "p1_teen_clash_teacher", "School", "1f4dd", [13, 17], "teacher",
    ["Clash With a Teacher", "Choque con un profesor", "Choque com um professor"],
    ["A grade feels unfair and the bell is about to ring.", "Una nota parece injusta y el timbre está por sonar.", "Uma nota parece injusta e o sinal está para tocar."],
    ["Argue your case", "Defender tu caso", "Defender seu caso"],
    ["You make a clear point, but the teacher remembers your tone.", "Tu punto queda claro, pero el profesor recuerda tu tono.", "Seu ponto fica claro, mas o professor lembra do seu tom."],
    { confidence: 2, trouble: 1, grades: 2 },
    ["Apologize and ask", "Disculparte y preguntar", "Pedir desculpas e perguntar"],
    ["The teacher explains the rubric and bumps you up a point.", "El profesor explica la rúbrica y te sube un punto.", "O professor explica os critérios e sobe um ponto."],
    { relationship: 2, grades: 3, smarts: 1 }
  );
  E(
    "p1_teen_new_sibling", "Family", "1f476", [13, 17], "parent",
    ["New Sibling", "Nuevo hermano", "Novo irmão"],
    ["The baby arrives and the house shifts around it.", "Llega el bebé y la casa cambia a su alrededor.", "O bebê chega e a casa muda ao redor dele."],
    ["Help out", "Ayudar", "Ajudar"],
    ["You learn to hold the bottle and the crying gets easier.", "Aprendes a sostener el biberón y el llanto se hace más fácil.", "Você aprende a segurar a mamadeira e o choro fica mais fácil."],
    { relationship: 3, stress: 2, confidence: 2 },
    ["Keep your distance", "Mantener distancia", "Manter distância"],
    ["Your room becomes your fortress and the house feels smaller.", "Tu cuarto se vuelve tu fortaleza y la casa se siente más pequeña.", "Seu quarto vira sua fortaleza e a casa parece menor."],
    { happiness: 1, relationship: -2 }
  );

  // ---------------------------------------------------------------- young
  E(
    "p1_young_night_shift", "Work", "1f4bc", [18, 25], "none",
    ["Night Shift", "Turno de noche", "Turno da noite"],
    ["The warehouse offers double pay for the graveyard shift.", "El almacén ofrece doble paga por el turno de madrugada.", "O armazém oferece pagamento dobrado pelo turno da madrugada."],
    ["Take it", "Aceptarlo", "Aceitar"],
    ["The money is real, but so are the dark circles.", "El dinero es real, pero las ojeras también.", "O dinheiro é real, mas as olheiras também."],
    { money: 600, health: -3, stress: 3 },
    ["Keep your sleep", "Mantener tu sueño", "Manter seu sono"],
    ["You sleep like a person and stay sharp.", "Duermes como una persona y sigues despierto.", "Você dorme como gente e continua afiado."],
    { health: 2, stress: -2, smarts: 1 }
  );
  E(
    "p1_young_freelance", "Money", "1f4bb", [18, 25], "none",
    ["Freelance Gig", "Trabajo freelance", "Freela"],
    ["A stranger online needs a design by Friday.", "Un desconocido en línea necesita un diseño para el viernes.", "Um estranho na internet precisa de um design até sexta."],
    ["Pitch hard", "Venderte bien", "Se vender bem"],
    ["They say yes and pay half up front.", "Dicen que sí y pagan la mitad por adelantado.", "Eles dizem sim e pagam metade adiantado."],
    { money: 350, confidence: 3, stress: 2 },
    ["Wait for a better offer", "Esperar una oferta mejor", "Esperar uma oferta melhor"],
    ["Nothing arrives, and the week feels long.", "No llega nada, y la semana se siente larga.", "Nada chega, e a semana parece longa."],
    { happiness: -1, money: 50 }
  );
  E(
    "p1_young_move_in", "Love", "1f48d", [20, 25], "lover",
    ["Moving In", "Mudarse juntos", "Mudar juntos"],
    ["Your partner leaves a key on the table and waits.", "Tu pareja deja una llave sobre la mesa y espera.", "Seu parceiro deixa uma chave na mesa e espera."],
    ["Move in together", "Mudarse juntos", "Mudar juntos"],
    ["The apartment is cramped and happy and entirely yours.", "El apartamento es pequeño, feliz y totalmente vuestro.", "O apartamento é apertado, feliz e totalmente de vocês."],
    { relationship: 4, happiness: 4, money: -300 },
    ["Keep separate places", "Mantener casas separadas", "Manter casas separadas"],
    ["Things stay easy, but a little distance creeps in.", "Todo sigue fácil, pero se cuela un poco de distancia.", "Tudo continua fácil, mas um pouco de distância aparece."],
    { relationship: -2, happiness: 1 }
  );
  E(
    "p1_young_student_loan", "Money", "1f393", [18, 25], "none",
    ["Student Loan", "Préstamo estudiantil", "Empréstimo estudantil"],
    ["The first payment notice arrives and the number stings.", "Llega el primer aviso de pago y el número escuece.", "O primeiro aviso de pagamento chega e o número dói."],
    ["Pay it now", "Pagarlo ahora", "Pagar agora"],
    ["Your savings drop, but the weight lifts off your chest.", "Tus ahorros bajan, pero el peso se va del pecho.", "Suas economias caem, mas o peso sai do peito."],
    { money: -800, stress: -4, happiness: 2 },
    ["Defer it", "Aplazarlo", "Adiar"],
    ["The extra months feel good until the interest is added.", "Los meses extra sienten bien hasta que se suma el interés.", "Os meses extras parecem bons até os juros serem somados."],
    { stress: 3, money: -100, smarts: 1 }
  );
  E(
    "p1_young_interview", "Work", "1f4bc", [18, 25], "none",
    ["Job Interview", "Entrevista de trabajo", "Entrevista de emprego"],
    ["A small company calls you in for a first interview.", "Una pequeña empresa te llama para una primera entrevista.", "Uma empresa pequena te chama para uma primeira entrevista."],
    ["Prepare thoroughly", "Prepararte a fondo", "Preparar a fundo"],
    ["You answer every question and the manager nods.", "Respondes todas las preguntas y el gerente asiente.", "Você responde todas as perguntas e o gerente acena."],
    { perf: 3, confidence: 3, happiness: 2 },
    ["Wing it", "Improvisar", "Improvisar"],
    ["You blank on the basics and leave early.", "Te quedas en blanco en lo básico y te vas pronto.", "Você trava no básico e vai embora cedo."],
    { stress: 3, confidence: -2 }
  );
  E(
    "p1_young_first_car", "Money", "1f697", [18, 25], "none",
    ["First Car", "Primer coche", "Primeiro carro"],
    ["A used car listing is three blocks away and cheap.", "Un anuncio de coche usado está a tres calles y es barato.", "Um anúncio de carro usado está a três quarteirões e é barato."],
    ["Buy it", "Comprarlo", "Comprar"],
    ["It smells like old coffee and freedom.", "Huele a café viejo y a libertad.", "Cheira a café velho e liberdade."],
    { money: -1200, happiness: 5, confidence: 2 },
    ["Save the money", "Ahorrar el dinero", "Economizar o dinheiro"],
    ["Your budget stays healthy and the bus still runs.", "Tu presupuesto sigue sano y el autobús sigue pasando.", "Seu orçamento continua saudável e o ônibus ainda passa."],
    { money: 200, happiness: -1 }
  );
  E(
    "p1_young_hostel", "Life", "1f680", [18, 25], "none",
    ["Cheap Flight", "Vuelo barato", "Voo barato"],
    ["A last-minute ticket costs less than a week of groceries.", "Un billete de última hora cuesta menos que una semana de compras.", "Uma passagem de última hora custa menos que uma semana de mercado."],
    ["Go", "Ir", "Ir"],
    ["You sleep in a hostel and see a city you will never forget.", "Duermes en un hostal y ves una ciudad que nunca olvidarás.", "Você dorme em um hostel e vê uma cidade que nunca vai esquecer."],
    { happiness: 6, smarts: 2, money: -500 },
    ["Stay home", "Quedarte en casa", "Ficar em casa"],
    ["The savings grow and the photos stay online.", "Los ahorros crecen y las fotos se quedan en línea.", "As economias crescem e as fotos ficam online."],
    { money: 150, happiness: -1 }
  );
  E(
    "p1_young_therapy", "Life", "1f3e5", [18, 25], "none",
    ["Therapy", "Terapia", "Terapia"],
    ["A friend mentions their therapist and you wonder.", "Un amigo menciona a su terapeuta y te lo preguntas.", "Um amigo menciona o terapeuta e você pensa."],
    ["Book a session", "Reservar una sesión", "Marcar uma sessão"],
    ["Talking helps more than you expected.", "Hablar ayuda más de lo que esperabas.", "Falar ajuda mais do que você esperava."],
    { stress: -4, happiness: 3, health: 1, money: -120 },
    ["Tough it out", "Aguantar", "Aguentar"],
    ["You manage, but the same thoughts keep circling.", "Lo manejas, pero los mismos pensamientos siguen dando vueltas.", "Você aguenta, mas os mesmos pensamentos continuam circulando."],
    { stress: 2, happiness: -1 }
  );
  E(
    "p1_young_stream", "Social", "1f4f1", [18, 25], "none",
    ["Going Live", "Salir en directo", "Entrar ao vivo"],
    ["Your friends dare you to stream for an hour.", "Tus amigos te retan a transmitir una hora.", "Seus amigos te desafiam a transmitir por uma hora."],
    ["Go live", "Salir en vivo", "Entrar ao vivo"],
    ["Twelve strangers watch, then a hundred, then a thousand.", "Doce desconocidos miran, luego cien, luego mil.", "Doze estranhos assistem, depois cem, depois mil."],
    { fame: 5, money: 120, stress: 3, confidence: 3 },
    ["Stay offline", "Mantenerte desconectado", "Ficar offline"],
    ["You keep your privacy and a quiet night.", "Mantienes tu privacidad y una noche tranquila.", "Você mantém sua privacidade e uma noite tranquila."],
    { happiness: 1, stress: -1 }
  );
  E(
    "p1_young_crypto", "Money", "1f4c8", [18, 25], "none",
    ["Hot Tip", "Consejo caliente", "Dica quente"],
    ["A friend swears a coin will triple by spring.", "Un amigo jura que una moneda se triplicará para primavera.", "Um amigo jura que uma moeda vai triplicar até a primavera."],
    ["Invest a little", "Invertir un poco", "Investir um pouco"],
    ["It doubles, then wobbles, and you cash out nervous but ahead.", "Se duplica, luego tiembla, y retiras nervioso pero con ganancia.", "Dobra, depois oscila, e você saca nervoso mas no lucro."],
    { money: 400, stress: 2, smarts: 1 },
    ["Ignore the tip", "Ignorar el consejo", "Ignorar a dica"],
    ["The coin crashes and you feel quietly brilliant.", "La moneda se desploma y te sientes calladamente brillante.", "A moeda desaba e você se sente silenciosamente brilhante."],
    { money: 0, smarts: 2, happiness: 1 }
  );
  E(
    "p1_young_language", "School", "1f4da", [18, 25], "none",
    ["Language Class", "Clase de idioma", "Aula de idioma"],
    ["Evening classes start next week at the community center.", "Las clases nocturnas empiezan la próxima semana en el centro comunitario.", "As aulas noturnas começam semana que vem no centro comunitário."],
    ["Enroll", "Inscribirte", "Inscrever-se"],
    ["Ordering coffee in a new language feels like a superpower.", "Pedir café en un idioma nuevo se siente como un superpoder.", "Pedir café em um novo idioma parece um superpoder."],
    { smarts: 4, confidence: 2, money: -150 },
    ["Skip it", "Saltártela", "Pular"],
    ["The sign-up sheet fills without you.", "La hoja de inscripción se llena sin ti.", "A lista de inscrição enche sem você."],
    { happiness: -1 }
  );
  E(
    "p1_young_karaoke", "Social", "1f3a4", [18, 25], "friend",
    ["Karaoke Night", "Noche de karaoke", "Noite de karaokê"],
    ["The mic is free and {first} is already scrolling the song list.", "El micrófono está libre y {first} ya busca la lista de canciones.", "O microfone está livre e {first} já rola a lista de músicas."],
    ["Sing your heart out", "Cantar con el alma", "Cantar com a alma"],
    ["You hit the high note and the bar loses it.", "Llegas a la nota alta y el bar se vuelve loco.", "Você acerta a nota alta e o bar vai à loucura."],
    { popularity: 3, happiness: 4, confidence: 2 },
    ["Be the audience", "Ser el público", "Ser a plateia"],
    ["You cheer the loudest and keep your dignity.", "Aplaudes más fuerte y conservas tu dignidad.", "Você aplaude mais alto e mantém a dignidade."],
    { friend: 30, happiness: 3 }
  );

  // ---------------------------------------------------------------- adult
  E(
    "p1_adult_renovation", "Money", "1f527", [26, 45], "none",
    ["Kitchen Renovation", "Reforma de cocina", "Reforma da cozinha"],
    ["The cabinets are falling apart and the quote is scary.", "Los armarios se desmoronan y el presupuesto da miedo.", "Os armários estão caindo e o orçamento assusta."],
    ["Do it properly", "Hacerlo bien", "Fazer direito"],
    ["The new kitchen changes how the whole house feels.", "La cocina nueva cambia cómo se siente toda la casa.", "A cozinha nova muda como a casa inteira parece."],
    { money: -4000, happiness: 4, relationship: 2 },
    ["Patch it up", "Parchearlo", "Remendar"],
    ["It holds for now, but the drawer still sticks.", "Aguanta por ahora, pero el cajón sigue atascado.", "Aguenta por enquanto, mas a gaveta ainda emperra."],
    { money: -300, stress: 2, happiness: -1 }
  );
  E(
    "p1_adult_childcare", "Family", "1f476", [26, 45], "child",
    ["Childcare Crunch", "Lío con el cuidado infantil", "Correria com a creche"],
    ["Work calls and the sitter cancels at the same time.", "El trabajo llama y la niñera cancela al mismo tiempo.", "O trabalho chama e a babá cancela ao mesmo tempo."],
    ["Take the day off", "Tomarte el día libre", "Tirar o dia de folga"],
    ["You build a pillow fort and the deadline survives.", "Construyes un fuerte de almohadas y el plazo sobrevive.", "Você constrói um forte de almofadas e o prazo sobrevive."],
    { relationship: 3, stress: 2, perf: -1 },
    ["Pay emergency care", "Pagar cuidado de emergencia", "Pagar cuidado de emergência"],
    ["The sitter costs a fortune and the meeting goes fine.", "La niñera cuesta una fortuna y la reunión sale bien.", "A babá custa uma fortuna e a reunião corre bem."],
    { money: -200, perf: 2, stress: 1 }
  );
  E(
    "p1_adult_inlaws", "Family", "1f3e0", [26, 45], "lover",
    ["The In-Laws Visit", "Visita de los suegros", "Visita dos sogros"],
    ["A week-long visit is announced with two days of notice.", "Se anuncia una visita de una semana con dos días de aviso.", "Uma visita de uma semana é anunciada com dois dias de aviso."],
    ["Host with a smile", "Recibir con una sonrisa", "Receber com um sorriso"],
    ["The house is spotless and the stories are endless.", "La casa queda impecable y las historias no acaban.", "A casa fica impecável e as histórias não acabam."],
    { relationship: 3, stress: 3, happiness: 1 },
    ["Invent a trip", "Inventar un viaje", "Inventar uma viagem"],
    ["You escape, but your partner notices the excuse.", "Escapas, pero tu pareja nota la excusa.", "Você escapa, mas seu parceiro percebe a desculpa."],
    { relationship: -3, stress: -1, happiness: 2 }
  );
  E(
    "p1_adult_office_politics", "Work", "1f4bc", [26, 45], "coworker",
    ["Office Politics", "Política de oficina", "Política de escritório"],
    ["A coworker wants you to back their plan in the meeting.", "Un compañero quiere que apoyes su plan en la reunión.", "Um colega quer que você apoie o plano dele na reunião."],
    ["Play the game", "Entrar al juego", "Entrar no jogo"],
    ["Your support is remembered when the promotions are discussed.", "Tu apoyo se recuerda cuando se habla de ascensos.", "Seu apoio é lembrado quando os aumentos são discutidos."],
    { perf: 3, stress: 2, relationship: 1 },
    ["Stay neutral", "Mantenerte neutral", "Ficar neutro"],
    ["You keep your hands clean and lose a little momentum.", "Mantienes las manos limpias y pierdes algo de impulso.", "Você mantém as mãos limpas e perde um pouco de impulso."],
    { perf: -1, stress: -1, smarts: 1 }
  );
  E(
    "p1_adult_remote", "Work", "1f4bb", [26, 45], "boss",
    ["Remote Offer", "Oferta de teletrabajo", "Oferta de home office"],
    ["Your boss offers two days a week at home.", "Tu jefe ofrece dos días a la semana en casa.", "Seu chefe oferece dois dias por semana em casa."],
    ["Accept", "Aceptar", "Aceitar"],
    ["The commute disappears and the mornings get softer.", "El trayecto desaparece y las mañanas se vuelven más suaves.", "O deslocamento desaparece e as manhãs ficam mais leves."],
    { happiness: 4, perf: 2, stress: -2 },
    ["Refuse", "Rechazar", "Recusar"],
    ["You keep the office rhythm and the visibility.", "Mantienes el ritmo de oficina y la visibilidad.", "Você mantém o ritmo do escritório e a visibilidade."],
    { perf: 2, relationship: 2, happiness: -1 }
  );
  E(
    "p1_adult_commute", "Life", "1f697", [26, 45], "none",
    ["Long Commute", "Trayecto largo", "Deslocamento longo"],
    ["Forty minutes each way is a lot of empty time.", "Cuarenta minutos por trayecto es mucho tiempo vacío.", "Quarenta minutos por trecho é muito tempo vazio."],
    ["Listen to podcasts", "Escuchar pódcast", "Ouvir podcasts"],
    ["You learn something new every single day.", "Aprendes algo nuevo cada día.", "Você aprende algo novo todos os dias."],
    { smarts: 3, happiness: 1 },
    ["Just drive", "Solo conducir", "Só dirigir"],
    ["The radio and the road are enough.", "La radio y la carretera bastan.", "O rádio e a estrada bastam."],
    { happiness: 1, stress: -1 }
  );
  E(
    "p1_adult_marathon", "Life", "1f3c8", [26, 45], "none",
    ["Charity Marathon", "Maratón benéfico", "Maratona beneficente"],
    ["A flyer invites you to run for a cause.", "Un folleto te invita a correr por una causa.", "Um panfleto te convida a correr por uma causa."],
    ["Train and run", "Entrenar y correr", "Treinar e correr"],
    ["You cross the line exhausted, proud and a little weepy.", "Cruzas la meta agotado, orgulloso y algo lloroso.", "Você cruza a linha exausto, orgulhoso e um pouco choroso."],
    { health: 4, confidence: 3, happiness: 3 },
    ["Donate instead", "Donar en su lugar", "Doar em vez disso"],
    ["The cause gets the money and you keep your knees.", "La causa recibe el dinero y tú conservas las rodillas.", "A causa recebe o dinheiro e você mantém os joelhos."],
    { money: -100, happiness: 2 }
  );
  E(
    "p1_adult_tax_audit", "Money", "1f4c8", [26, 45], "none",
    ["Tax Audit", "Auditoría fiscal", "Auditoria fiscal"],
    ["A letter says your return has been selected.", "Una carta dice que tu declaración ha sido seleccionada.", "Uma carta diz que sua declaração foi selecionada."],
    ["Comply fully", "Cumplir del todo", "Cumprir tudo"],
    ["It takes a weekend of receipts, but you sleep after.", "Cuesta un fin de semana de recibos, pero luego duermes.", "Custa um fim de semana de recibos, mas depois você dorme."],
    { stress: 3, money: -200, happiness: 1 },
    ["Ignore it", "Ignorarla", "Ignorar"],
    ["The reminders get firmer and the fine gets bigger.", "Los recordatorios se vuelven más firmes y la multa más grande.", "Os lembretes ficam mais firmes e a multa maior."],
    { stress: 5, money: -600 }
  );
  E(
    "p1_adult_lawsuit", "Money", "1f46e", [26, 45], "anyone",
    ["Small Lawsuit", "Pequeña demanda", "Pequeno processo"],
    ["A fender bender turns into a claim and a stack of forms.", "Un golpe de coche se convierte en un reclamo y un montón de formularios.", "Uma batida de carro vira uma reclamação e uma pilha de formulários."],
    ["Settle quietly", "Llegar a un acuerdo", "Fazer um acordo"],
    ["It costs money, but the stress ends today.", "Cuesta dinero, pero el estrés termina hoy.", "Custa dinheiro, mas o estresse termina hoje."],
    { money: -700, stress: -3 },
    ["Fight it", "Pelearlo", "Brigar"],
    ["You win some and lose sleep every night.", "Ganas algo y pierdes sueño cada noche.", "Você ganha algo e perde sono toda noite."],
    { money: -300, stress: 4, confidence: 2 }
  );
  E(
    "p1_adult_book_club", "Social", "1f4da", [26, 45], "friend",
    ["Book Club", "Club de lectura", "Clube do livro"],
    ["{first} needs one more member and promises snacks.", "{first} necesita un miembro más y promete snacks.", "{first} precisa de mais um membro e promete petiscos."],
    ["Join", "Unirte", "Entrar"],
    ["You disagree about the ending for an hour and leave happy.", "Discutes el final durante una hora y te vas feliz.", "Você discorda do final por uma hora e sai feliz."],
    { smarts: 2, friend: 40, happiness: 3 },
    ["Pass", "Pasar", "Passar"],
    ["You finish the book alone and it is still good.", "Terminas el libro solo y sigue estando bien.", "Você termina o livro sozinho e ainda é bom."],
    { smarts: 1, happiness: 1 }
  );
  E(
    "p1_adult_smoking", "Life", "1f48a", [26, 45], "none",
    ["Quit Day", "Día de dejarlo", "Dia de parar"],
    ["A pack is half empty and the decision is overdue.", "El paquete está medio vacío y la decisión llega tarde.", "O maço está pela metade e a decisão está atrasada."],
    ["Quit today", "Dejarlo hoy", "Parar hoje"],
    ["The first week is awful, then your lungs thank you.", "La primera semana es horrible, luego tus pulmones te agradecen.", "A primeira semana é horrível, depois seus pulmões agradecem."],
    { health: 5, stress: 3, happiness: 1 },
    ["Not yet", "Todavía no", "Ainda não"],
    ["You enjoy it now and pay for it later.", "Lo disfrutas ahora y lo pagas después.", "Você curte agora e paga depois."],
    { health: -3, happiness: 2 }
  );
  E(
    "p1_adult_sibling_wedding", "Family", "1f492", [26, 45], "sibling",
    ["Sibling's Wedding", "Boda de tu hermano", "Casamento do irmão"],
    ["Your sibling is getting married and asks you to give a speech.", "Tu hermano se casa y te pide un discurso.", "Seu irmão vai casar e pede um discurso."],
    ["Give the speech", "Dar el discurso", "Fazer o discurso"],
    ["You tell one embarrassing story and one beautiful one.", "Cuentas una historia vergonzosa y una hermosa.", "Você conta uma história embaraçosa e uma linda."],
    { relationship: 4, confidence: 2, happiness: 4 },
    ["Just attend", "Solo asistir", "Só comparecer"],
    ["You blend into the crowd and nobody minds.", "Te mezclas con la multitud y a nadie le importa.", "Você se mistura à multidão e ninguém se importa."],
    { relationship: 2, happiness: 2 }
  );

  // ---------------------------------------------------------------- middle
  E(
    "p1_mid_glasses", "Life", "1f3e5", [46, 64], "none",
    ["New Glasses", "Gafas nuevas", "Óculos novos"],
    ["Words at the back of the room have gone fuzzy.", "Las palabras del fondo de la sala se ven borrosas.", "As palavras no fundo da sala ficaram borradas."],
    ["Get your eyes checked", "Revisarte la vista", "Checar a visão"],
    ["The world sharpens and the headaches fade.", "El mundo se afila y los dolores de cabeza se van.", "O mundo fica nítido e as dores de cabeça somem."],
    { smarts: 2, health: 2, happiness: 2, money: -150 },
    ["Squint and ignore", "Entrecerrar los ojos e ignorar", "Apertar os olhos e ignorar"],
    ["You misread an important email and feel silly.", "Lees mal un correo importante y te sientes tonto.", "Você lê errado um e-mail importante e se sente bobo."],
    { stress: 2, smarts: -1 }
  );
  E(
    "p1_mid_bp", "Life", "1f48a", [46, 64], "none",
    ["Blood Pressure", "Presión arterial", "Pressão arterial"],
    ["The clinic numbers are higher than last year.", "Los números de la clínica son más altos que el año pasado.", "Os números da clínica estão mais altos que no ano passado."],
    ["Monitor and adjust", "Controlar y ajustar", "Monitorar e ajustar"],
    ["Walks and less salt bring the numbers down.", "Caminatas y menos sal bajan los números.", "Caminhadas e menos sal baixam os números."],
    { health: 3, stress: -2, happiness: 1 },
    ["Ignore it", "Ignorarlo", "Ignorar"],
    ["You feel fine until you do not.", "Te sientes bien hasta que dejas de estarlo.", "Você se sente bem até não sentir."],
    { health: -3, stress: 1 }
  );
  E(
    "p1_mid_downsizing", "Money", "1f3e0", [46, 64], "none",
    ["Downsizing", "Mudarse a algo más pequeño", "Mudar para menor"],
    ["The house is too big now and the stairs are many.", "La casa es demasiado grande ahora y las escaleras son muchas.", "A casa está grande demais agora e as escadas são muitas."],
    ["Sell and downsize", "Vender y mudarte", "Vender e mudar"],
    ["The new place is small, bright and easy to keep.", "El lugar nuevo es pequeño, luminoso y fácil de mantener.", "O lugar novo é pequeno, claro e fácil de manter."],
    { money: 3000, stress: 2, happiness: 2 },
    ["Stay put", "Quedarte", "Ficar"],
    ["The memories stay, and so do the repairs.", "Los recuerdos se quedan, y también las reparaciones.", "As memórias ficam, e os reparos também."],
    { happiness: 2, stress: 1 }
  );
  E(
    "p1_mid_retirement_party", "Work", "1f389", [46, 64], "coworker",
    ["Retirement Party", "Fiesta de jubilación", "Festa de aposentadoria"],
    ["A coworker is retiring after thirty years.", "Un compañero se jubila después de treinta años.", "Um colega se aposenta depois de trinta anos."],
    ["Attend and toast", "Asistir y brindar", "Comparecer e brindar"],
    ["The stories are long and the cake is worth it.", "Las historias son largas y el pastel vale la pena.", "As histórias são longas e o bolo vale a pena."],
    { relationship: 3, happiness: 3 },
    ["Skip it", "Saltártela", "Pular"],
    ["The office feels quieter and you miss a good story.", "La oficina se siente más callada y te pierdes una buena historia.", "O escritório fica mais quieto e você perde uma boa história."],
    { happiness: -1 }
  );
  E(
    "p1_mid_loss_friend", "Life", "1f494", [46, 64], "none",
    ["An Old Friend Passes", "Un viejo amigo fallece", "Um velho amigo parte"],
    ["The news arrives quietly and the day slows down.", "La noticia llega en silencio y el día se frena.", "A notícia chega em silêncio e o dia desacelera."],
    ["Grieve openly", "Vivir el duelo", "Viver o luto"],
    ["You cry, remember, and feel lighter afterward.", "Lloras, recuerdas y luego te sientes más ligero.", "Você chora, lembra e depois se sente mais leve."],
    { stress: -3, happiness: 1, relationship: 2 },
    ["Celebrate their life", "Celebrar su vida", "Celebrar a vida deles"],
    ["Friends gather and tell the funniest stories.", "Los amigos se reúnen y cuentan las historias más divertidas.", "Os amigos se reúnem e contam as histórias mais engraçadas."],
    { happiness: 2, friend: 30 }
  );
  E(
    "p1_mid_faith", "Life", "26ea", [46, 64], "none",
    ["Sunday Service", "Servicio dominical", "Culto de domingo"],
    ["A neighbor invites you to visit their church.", "Un vecino te invita a visitar su iglesia.", "Um vizinho te convida a visitar a igreja dele."],
    ["Go along", "Ir", "Ir junto"],
    ["The music and the quiet sit with you all week.", "La música y el silencio te acompañan toda la semana.", "A música e o silêncio ficam com você a semana toda."],
    { happiness: 2, relationship: 2, stress: -2 },
    ["Stay home", "Quedarte en casa", "Ficar em casa"],
    ["Sunday stays slow and entirely yours.", "El domingo sigue lento y totalmente tuyo.", "O domingo continua lento e totalmente seu."],
    { happiness: 1, stress: -1 }
  );

  // ---------------------------------------------------------------- senior
  E(
    "p1_senior_bingo", "Social", "1f3b2", [65, 100], "friend",
    ["Bingo Night", "Noche de bingo", "Noite de bingo"],
    ["The community hall smells like coffee and luck.", "El salón comunitario huele a café y suerte.", "O salão comunitário cheira a café e sorte."],
    ["Play your cards", "Jugar tus cartones", "Jogar suas cartelas"],
    ["You win the jackpot and the room applauds.", "Ganas el premio mayor y la sala aplaude.", "Você ganha o prêmio maior e a sala aplaude."],
    { money: 80, happiness: 4, popularity: 2 },
    ["Chat by the door", "Charlar en la puerta", "Conversar na porta"],
    ["You trade stories and forget the game entirely.", "Intercambias historias y olvidas el juego por completo.", "Você troca histórias e esquece o jogo por completo."],
    { friend: 40, happiness: 3 }
  );
  E(
    "p1_senior_birdwatch", "Life", "1f4f7", [65, 100], "none",
    ["Birdwatching", "Observar aves", "Observar pássaros"],
    ["A quiet park and a borrowed pair of binoculars.", "Un parque tranquilo y unos prismáticos prestados.", "Um parque tranquilo e um binóculo emprestado."],
    ["Take the trail", "Tomar el sendero", "Pegar a trilha"],
    ["A rare bird lands close enough to see clearly.", "Un pájaro raro aterriza lo bastante cerca para verlo bien.", "Um pássaro raro pousa perto o suficiente para ver bem."],
    { happiness: 3, health: 2, smarts: 1 },
    ["Sit on the bench", "Sentarte en el banco", "Sentar no banco"],
    ["The pigeons are company enough today.", "Las palomas son suficiente compañía hoy.", "Os pombos são companhia suficiente hoje."],
    { happiness: 2, stress: -1 }
  );
  E(
    "p1_senior_fall", "Life", "1f3e5", [65, 100], "none",
    ["A Bad Fall", "Una mala caída", "Uma queda feia"],
    ["The step is wet and your knee gives way.", "El escalón está mojado y la rodilla falla.", "O degrau está molhado e o joelho falha."],
    ["Call for help", "Pedir ayuda", "Pedir ajuda"],
    ["Help arrives fast and the doctor says nothing is broken.", "La ayuda llega rápido y el médico dice que no hay fractura.", "A ajuda chega rápido e o médico diz que não há fratura."],
    { health: 2, stress: -2, relationship: 1 },
    ["Get up and hide it", "Levantarte y ocultarlo", "Levantar e esconder"],
    ["The bruise blooms for weeks and you limp.", "El moretón crece durante semanas y cojeas.", "O hematoma cresce por semanas e você manca."],
    { health: -3, stress: 2 }
  );
  E(
    "p1_senior_hearing", "Life", "1f4f1", [65, 100], "grandchild",
    ["Hearing Aid", "Audífono", "Aparelho auditivo"],
    ["{first} whispers and you only catch half of it.", "{first} susurra y solo pillas la mitad.", "{first} sussurra e você só pega metade."],
    ["Get fitted", "Ponerte uno", "Colocar um"],
    ["Dinner conversation becomes loud and funny again.", "La conversación de la cena vuelve a ser ruidosa y divertida.", "A conversa do jantar volta a ser alta e divertida."],
    { smarts: 2, happiness: 4, money: -200 },
    ["Pretend to hear", "Fingir que oyes", "Fingir que ouve"],
    ["You nod at the wrong moment and everyone laughs.", "Asientes en el momento equivocado y todos se ríen.", "Você acena na hora errada e todos riem."],
    { happiness: -1, relationship: -1 }
  );
  E(
    "p1_senior_great_grandchild", "Family", "1f476", [65, 100], "child",
    ["Great-Grandchild", "Bisnieto", "Bisneto"],
    ["The family fills the living room and a tiny hand grabs your finger.", "La familia llena la sala y una mano diminuta agarra tu dedo.", "A família enche a sala e uma mãozinha agarra seu dedo."],
    ["Hold the baby", "Sostener al bebé", "Segurar o bebê"],
    ["You tell a story everyone has heard and nobody minds.", "Cuentas una historia que todos han oído y a nadie le importa.", "Você conta uma história que todos já ouviram e ninguém se importa."],
    { happiness: 6, relationship: 3, health: 1 },
    ["Rest instead", "Descansar", "Descansar"],
    ["You watch from the armchair with a full heart.", "Miras desde el sillón con el corazón lleno.", "Você observa da poltrona com o coração cheio."],
    { happiness: 3, health: 2 }
  );
  E(
    "p1_senior_meals", "Social", "1f37f", [65, 100], "anyone",
    ["Meals on Wheels", "Comida a domicilio", "Comida em casa"],
    ["A volunteer knocks with a warm tray and a smile.", "Un voluntario llama con una bandeja caliente y una sonrisa.", "Um voluntário bate com uma bandeja quente e um sorriso."],
    ["Accept the meal", "Aceptar la comida", "Aceitar a refeição"],
    ["The soup is good and the chat is better.", "La sopa está buena y la charla es mejor.", "A sopa é boa e a conversa é melhor."],
    { happiness: 3, health: 2, relationship: 1 },
    ["Invite them in", "Invitarles a pasar", "Convidar para entrar"],
    ["You trade stories and they stay for tea.", "Intercambian historias y se quedan a tomar té.", "Vocês trocam histórias e eles ficam para o chá."],
    { friend: 30, happiness: 3 }
  );
})();
