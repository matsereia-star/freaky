/*
 * FREAKY — acervo
 * ----------------------------------------------------------------------------
 * Tudo que aparece no site sai daqui. Para adicionar um filme, copie um bloco
 * de `films` e preencha. Campos:
 *
 *  id          slug único (usado na URL: #filme-<id>)
 *  cats        ids de categorias (gêneros) e sensações (moods) — ver abaixo
 *  ratings     imdb (0–10), rt (Rotten Tomatoes %), mc (Metacritic 0–100),
 *              lb (Letterboxd 0–5). Use null quando não houver.
 *              Notas aproximadas, coletadas manualmente. Na próxima fase
 *              isso vem de API (TMDB / OMDb).
 *  meters      0–5: medo, gore, tensao, bizarro
 *  art         c: [cor base, cor de luz], motif: ver js/art.js
 *  poster      (opcional) URL de imagem 2:3. Se existir, substitui a arte gerada.
 *  backdrop    (opcional) URL de imagem 16:9 para o topo da ficha.
 *  trailer     (opcional) ID do YouTube. Sem ID, o botão abre a busca do trailer.
 */
window.FREAKY = window.FREAKY || {};

FREAKY.categories = [
  { id: 'lancamentos', label: 'Lançamentos', title: 'Recém-saídos da cova', line: 'Acabaram de chegar e já cheiram a clássico. Ou a formol.' },
  { id: 'classicos', label: 'Clássicos', title: 'Os avós do seu trauma', line: 'Antes de virar referência, eles eram o motivo de alguém dormir de luz acesa.' },
  { id: 'cult', label: 'Cult', title: 'Seita oficial', line: 'A entrada é gratuita. A saída a gente ainda está negociando.' },
  { id: 'slasher', label: 'Slasher', title: 'Faca, grito e péssimas decisões', line: 'Ninguém aqui se arrependeu de dizer "vamos nos separar". Não deu tempo.' },
  { id: 'mockumentary', label: 'Mockumentary', title: 'Jura que é verdade', line: 'Entrevistas, depoimentos, imagens de arquivo e nenhuma chance de final feliz.' },
  { id: 'foundfootage', label: 'Found footage', title: 'Alguém achou a fita', line: 'O cinegrafista, ninguém achou.' },
  { id: 'zumbi', label: 'Zumbi', title: 'Mortos-vivos, vivos mortos de medo', line: 'Regra número um: mire na cabeça. Regra número dois: mire de novo.' },
  { id: 'terrir', label: 'Terrir', title: 'Terrir: gargalhada com sangue', line: 'Rir também é mecanismo de defesa. Aqui você vai precisar dos dois.' }
];

FREAKY.moods = [
  { id: 'psicologico', label: 'Psicológico', title: 'Mente em curto-circuito', line: 'Pra sair do filme questionando a própria sanidade. E a da sua família.' },
  { id: 'pesado', label: 'Pesado', title: 'Estômago de aço', line: 'Assista de estômago vazio. Não é dica de dieta, é aviso.' },
  { id: 'esdruxulo', label: 'Esdrúxulo', title: 'Que diabos eu acabei de ver?', line: 'Você vai tentar explicar pra alguém amanhã. Vai falhar.' },
  { id: 'claustrofobico', label: 'Claustrofóbico', title: 'Sem saída de emergência', line: 'Respira fundo enquanto ainda tem ar.' },
  { id: 'folk', label: 'Folk horror', title: 'Não aceite o chá', line: 'O vilarejo é lindo, o povo é acolhedor e você nunca mais volta pra casa.' },
  { id: 'slowburn', label: 'Fogo lento', title: 'Medo em banho-maria', line: 'Chega devagar, sem pressa. Tipo boleto. E dói igual.' }
];

// Os três cartazes em destaque no banner da home
FREAKY.featured = ['o-iluminado', 'hereditario', 'pecadores'];

FREAKY.films = [
  /* ───────────── Lançamentos ───────────── */
  {
    id: 'pecadores', title: 'Pecadores', original: 'Sinners', year: 2025, runtime: 137, country: 'EUA',
    director: 'Ryan Coogler', cast: ['Michael B. Jordan', 'Hailee Steinfeld', 'Miles Caton', 'Delroy Lindo'],
    cats: ['lancamentos'],
    ratings: { imdb: 7.6, rt: 97, mc: 84, lb: 4.1 },
    meters: { medo: 3, gore: 4, tensao: 4, bizarro: 2 },
    tagline: 'Blues, gim e convidados que só entram se você convidar. Não convide.',
    synopsis: 'Mississippi, 1932. Os gêmeos Smoke e Stack voltam à cidade natal com dinheiro sujo no bolso e um plano: abrir um juke joint para a comunidade negra local. A noite de inauguração tem blues, gim e casa cheia, até que alguns visitantes muito educados aparecem na porta pedindo, gentilmente, para entrar.',
    verdict: 'Coogler mistura musical, faroeste e filme de vampiro, e de algum jeito tudo fica melhor junto. Como sangue e gim.',
    art: { c: ['#2c130b', '#b5651d'], motif: 'moon' }
  },
  {
    id: 'a-hora-do-mal', title: 'A Hora do Mal', original: 'Weapons', year: 2025, runtime: 128, country: 'EUA',
    director: 'Zach Cregger', cast: ['Julia Garner', 'Josh Brolin', 'Alden Ehrenreich', 'Amy Madigan'],
    cats: ['lancamentos', 'esdruxulo'],
    ratings: { imdb: 7.5, rt: 94, mc: 81, lb: 4.0 },
    meters: { medo: 4, gore: 3, tensao: 5, bizarro: 4 },
    tagline: 'Dezessete crianças sumiram às 2h17. A reunião de pais vai ser tensa.',
    synopsis: 'Às 2h17 de uma madrugada qualquer, dezessete crianças da mesma turma levantam da cama, abrem a porta de casa e correm escuridão adentro. Só uma não sumiu. A cidade quer um culpado, e a professora da turma é a candidata mais conveniente.',
    verdict: 'Contado em capítulos, como um quebra-cabeça montado por alguém com senso de humor doentio. O terceiro ato faz a sala inteira gritar e rir de nervoso ao mesmo tempo.',
    art: { c: ['#141a26', '#c9b27a'], motif: 'rays' }
  },
  {
    id: 'a-substancia', title: 'A Substância', original: 'The Substance', year: 2024, runtime: 141, country: 'França / Reino Unido',
    director: 'Coralie Fargeat', cast: ['Demi Moore', 'Margaret Qualley', 'Dennis Quaid'],
    cats: ['lancamentos', 'esdruxulo', 'pesado'],
    ratings: { imdb: 7.3, rt: 89, mc: 78, lb: 3.8 },
    meters: { medo: 3, gore: 5, tensao: 4, bizarro: 5 },
    tagline: 'Uma rotina de skincare que saiu levemente do controle.',
    synopsis: 'Demitida no aniversário de 50 anos por um chefe que acha que ela "passou do prazo", uma estrela de programa de ginástica aceita testar uma droga clandestina que cria uma versão mais jovem e perfeita de si mesma. A regra é simples: uma semana para cada uma, sem exceção. Regras simples, como você sabe, existem para ser quebradas.',
    verdict: 'Uma sátira sobre a ditadura da juventude que começa elegante e termina num banho de sangue tão exagerado que vira ópera. Não coma durante.',
    art: { c: ['#2a0f14', '#e7c9c3'], motif: 'drop' }
  },
  {
    id: 'faca-ela-voltar', title: 'Faça Ela Voltar', original: 'Bring Her Back', year: 2025, runtime: 104, country: 'Austrália',
    director: 'Danny e Michael Philippou', cast: ['Sally Hawkins', 'Billy Barratt', 'Sora Wong', 'Jonah Wren Phillips'],
    cats: ['lancamentos', 'pesado', 'psicologico'],
    ratings: { imdb: 7.1, rt: 91, mc: 76, lb: 3.8 },
    meters: { medo: 4, gore: 5, tensao: 5, bizarro: 3 },
    tagline: 'A mãe adotiva mais acolhedora do mundo. Acolhedora até demais.',
    synopsis: 'Depois da morte do pai, o adolescente Andy e a meia-irmã Piper, que é quase cega, vão morar com Laura, uma mãe adotiva calorosa, excêntrica e atenciosa além da conta. Na casa já vive outro menino, calado e estranho. E Laura tem planos bem específicos para o luto que carrega.',
    verdict: 'Os irmãos Philippou, de "Fale Comigo", voltam mais cruéis. Tem cena que você vai assistir por entre os dedos, e mesmo assim vai ser demais.',
    art: { c: ['#13211c', '#d9d6d2'], motif: 'circle' }
  },
  {
    id: 'nosferatu', title: 'Nosferatu', original: 'Nosferatu', year: 2024, runtime: 132, country: 'EUA',
    director: 'Robert Eggers', cast: ['Lily-Rose Depp', 'Bill Skarsgård', 'Nicholas Hoult', 'Willem Dafoe'],
    cats: ['lancamentos', 'slowburn'],
    ratings: { imdb: 7.2, rt: 85, mc: 78, lb: 3.7 },
    meters: { medo: 4, gore: 3, tensao: 4, bizarro: 3 },
    tagline: 'O pior cliente da história do mercado imobiliário.',
    synopsis: 'Alemanha, 1838. Um jovem corretor viaja até os Cárpatos para fechar negócio com um conde recluso, deixando em casa a esposa, Ellen, atormentada por visões desde a infância. O cliente está menos interessado no imóvel do que nela, e atravessa o continente trazendo ratos, peste e uma obsessão antiga.',
    verdict: 'Eggers refaz o clássico mudo de 1922 como um pesadelo gótico em cinza e luar. É lindo de doer, e o conde nunca esteve tão podre.',
    art: { c: ['#16181d', '#9aa3ad'], motif: 'stairs' }
  },
  {
    id: 'longlegs', title: 'Longlegs: Vínculo Mortal', original: 'Longlegs', year: 2024, runtime: 101, country: 'EUA',
    director: 'Osgood Perkins', cast: ['Maika Monroe', 'Nicolas Cage', 'Alicia Witt', 'Blair Underwood'],
    cats: ['lancamentos', 'slowburn', 'psicologico'],
    ratings: { imdb: 6.7, rt: 86, mc: 77, lb: 3.4 },
    meters: { medo: 4, gore: 2, tensao: 5, bizarro: 4 },
    tagline: 'Feliz aniversário. Não abra a porta.',
    synopsis: 'Anos 1990. A agente do FBI Lee Harker tem uma intuição que beira o sobrenatural e é escalada para um caso que ninguém resolveu: famílias inteiras mortas ao longo de décadas, sempre com cartas cifradas assinadas por "Longlegs". Quanto mais ela decifra o caso, mais o caso parece conhecê-la.',
    verdict: 'Um thriller de serial killer que vai apodrecendo em algo muito mais satânico. Nicolas Cage está irreconhecível, e isso é um elogio e um aviso.',
    art: { c: ['#231d10', '#c8a44a'], motif: 'triangle' }
  },
  {
    id: 'herege', title: 'Herege', original: 'Heretic', year: 2024, runtime: 111, country: 'EUA / Canadá',
    director: 'Scott Beck e Bryan Woods', cast: ['Hugh Grant', 'Sophie Thatcher', 'Chloe East'],
    cats: ['lancamentos', 'claustrofobico'],
    ratings: { imdb: 7.0, rt: 92, mc: 70, lb: 3.6 },
    meters: { medo: 3, gore: 2, tensao: 5, bizarro: 3 },
    tagline: 'Hugh Grant quer conversar sobre religião. Corra.',
    synopsis: 'Duas jovens missionárias batem à porta de um senhor simpático e erudito que diz querer conhecer a fé delas. A torta de mirtilo está no forno, a conversa é fascinante, e as portas da casa, elas logo descobrem, não abrem por dentro.',
    verdict: 'Um debate teológico que vira jogo de gato e rato num labirinto doméstico. Hugh Grant nunca foi tão charmoso, nem tão assustador justamente por ser charmoso.',
    art: { c: ['#1c1714', '#b98b5e'], motif: 'door' }
  },
  {
    id: 'exterminio-a-evolucao', title: 'Extermínio: A Evolução', original: '28 Years Later', year: 2025, runtime: 115, country: 'Reino Unido',
    director: 'Danny Boyle', cast: ['Jodie Comer', 'Aaron Taylor-Johnson', 'Alfie Williams', 'Ralph Fiennes'],
    cats: ['lancamentos', 'zumbi'],
    ratings: { imdb: 6.8, rt: 89, mc: 77, lb: 3.5 },
    meters: { medo: 4, gore: 4, tensao: 4, bizarro: 3 },
    tagline: 'Primeiro dia de caça do garoto. Dos infectados também.',
    synopsis: 'Quase três décadas depois do surto do vírus da fúria, a Grã-Bretanha é uma ilha em quarentena. Numa pequena comunidade ligada ao continente por uma estrada que só aparece na maré baixa, um menino de doze anos faz sua primeira incursão ao território infectado ao lado do pai. Lá fora, tudo evoluiu. Inclusive os infectados.',
    verdict: 'Boyle e Garland voltam ao apocalipse que inventaram e encontram algo inesperado: um filme sobre luto, memória e ossos. Muitos ossos.',
    art: { c: ['#18210f', '#9db38a'], motif: 'tree' }
  },

  /* ───────────── Clássicos ───────────── */
  {
    id: 'o-iluminado', title: 'O Iluminado', original: 'The Shining', year: 1980, runtime: 146, country: 'Reino Unido / EUA',
    director: 'Stanley Kubrick', cast: ['Jack Nicholson', 'Shelley Duvall', 'Danny Lloyd', 'Scatman Crothers'],
    cats: ['classicos', 'psicologico', 'claustrofobico'],
    ratings: { imdb: 8.4, rt: 83, mc: 68, lb: 4.3 },
    meters: { medo: 4, gore: 2, tensao: 5, bizarro: 3 },
    tagline: 'Muito trabalho e pouca diversão. Você conhece o resto.',
    synopsis: 'Jack Torrance aceita o emprego de zelador de inverno de um hotel isolado nas montanhas do Colorado e leva a esposa e o filho pequeno. A ideia é ter paz para escrever. Só que o hotel tem uma história, o menino tem um dom, e a neve fecha as estradas.',
    verdict: 'Kubrick transformou um hotel vazio no lugar mais assustador do cinema. Cada corredor é uma armadilha, cada carpete é um labirinto.',
    art: { c: ['#260b0e', '#d0632f'], motif: 'grid' }
  },
  {
    id: 'o-exorcista', title: 'O Exorcista', original: 'The Exorcist', year: 1973, runtime: 122, country: 'EUA',
    director: 'William Friedkin', cast: ['Ellen Burstyn', 'Linda Blair', 'Max von Sydow', 'Jason Miller'],
    cats: ['classicos', 'pesado'],
    ratings: { imdb: 8.1, rt: 78, mc: 82, lb: 4.0 },
    meters: { medo: 5, gore: 3, tensao: 5, bizarro: 3 },
    tagline: 'Pior que a adolescência. Por pouco.',
    synopsis: 'Em Georgetown, uma atriz famosa percebe mudanças assustadoras no comportamento da filha de doze anos. Quando médicos e psiquiatras esgotam as explicações, só sobra recorrer a dois padres: um em plena crise de fé e outro que já enfrentou aquilo antes.',
    verdict: 'Cinquenta anos depois, continua sendo o padrão-ouro da possessão. Tudo que veio depois é cópia, e quase toda cópia é pior.',
    art: { c: ['#12141a', '#e8d9a8'], motif: 'window' }
  },
  {
    id: 'psicose', title: 'Psicose', original: 'Psycho', year: 1960, runtime: 109, country: 'EUA',
    director: 'Alfred Hitchcock', cast: ['Anthony Perkins', 'Janet Leigh', 'Vera Miles', 'John Gavin'],
    cats: ['classicos', 'slasher'],
    ratings: { imdb: 8.5, rt: 96, mc: 97, lb: 4.3 },
    meters: { medo: 4, gore: 2, tensao: 5, bizarro: 3 },
    tagline: 'Banho rápido. Recomendação do Freaky.',
    synopsis: 'Uma secretária foge com 40 mil dólares do patrão e, no meio de uma tempestade, para num motel de beira de estrada quase abandonado. O dono é um rapaz tímido, educado e muito, muito dedicado à mãe.',
    verdict: 'Hitchcock matou a protagonista no meio do filme e o público nunca mais foi o mesmo. Os chuveiros também não.',
    art: { c: ['#121212', '#cfcfcf'], motif: 'waves' }
  },
  {
    id: 'o-bebe-de-rosemary', title: 'O Bebê de Rosemary', original: "Rosemary's Baby", year: 1968, runtime: 137, country: 'EUA',
    director: 'Roman Polanski', cast: ['Mia Farrow', 'John Cassavetes', 'Ruth Gordon', 'Sidney Blackmer'],
    cats: ['classicos', 'psicologico', 'slowburn'],
    ratings: { imdb: 8.0, rt: 96, mc: 96, lb: 4.1 },
    meters: { medo: 3, gore: 1, tensao: 4, bizarro: 3 },
    tagline: 'Vizinhos prestativos demais são um sinal vermelho.',
    synopsis: 'Um jovem casal se muda para um prédio antigo e elegante de Nova York. Os vizinhos idosos são atenciosos, o marido ator finalmente consegue um papel importante e Rosemary engravida. Tudo vai bem demais. Os vizinhos, principalmente.',
    verdict: 'Paranoia elegante sobre um corpo que deixa de pertencer à própria dona. E a vizinha mais assustadora de Nova York oferecendo um chá.',
    art: { c: ['#17222a', '#e3b7c0'], motif: 'ring' }
  },
  {
    id: 'alien', title: 'Alien, o 8º Passageiro', original: 'Alien', year: 1979, runtime: 117, country: 'Reino Unido / EUA',
    director: 'Ridley Scott', cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt', 'Ian Holm'],
    cats: ['classicos', 'claustrofobico'],
    ratings: { imdb: 8.5, rt: 93, mc: 89, lb: 4.3 },
    meters: { medo: 5, gore: 3, tensao: 5, bizarro: 3 },
    tagline: 'Sete tripulantes. Um passageiro sem passagem.',
    synopsis: 'A tripulação do cargueiro espacial Nostromo é acordada do sono criogênico para investigar um sinal vindo de um planeta desconhecido. Alguém traz uma coisa a bordo. A nave é enorme, escura e cheia de dutos, e o resgate mais próximo está a meses de distância.',
    verdict: 'Um filme de casa mal-assombrada em que a casa é uma nave e o fantasma é a criatura mais bem desenhada da história. Ripley é a mãe de todas as final girls.',
    art: { c: ['#0c1714', '#7fa38f'], motif: 'egg' }
  },
  {
    id: 'o-enigma-de-outro-mundo', title: 'O Enigma de Outro Mundo', original: 'The Thing', year: 1982, runtime: 109, country: 'EUA',
    director: 'John Carpenter', cast: ['Kurt Russell', 'Keith David', 'Wilford Brimley', 'T. K. Carter'],
    cats: ['classicos', 'cult', 'claustrofobico'],
    ratings: { imdb: 8.2, rt: 85, mc: 57, lb: 4.3 },
    meters: { medo: 5, gore: 5, tensao: 5, bizarro: 5 },
    tagline: 'Não confie em ninguém. Nem no cachorro.',
    synopsis: 'Numa base de pesquisa na Antártida, doze homens recebem a visita de um cão fugindo de um helicóptero norueguês. O cão não é um cão. Em pouco tempo, ninguém tem certeza de quem ainda é humano, e a tempestade lá fora não deixa ninguém sair.',
    verdict: 'Paranoia em estado puro, efeitos práticos que ainda dão nojo e um final que até hoje gera briga. Fracassou no lançamento e virou religião.',
    art: { c: ['#0d1820', '#cfe3ee'], motif: 'dots' }
  },
  {
    id: 'halloween', title: 'Halloween: A Noite do Terror', original: 'Halloween', year: 1978, runtime: 91, country: 'EUA',
    director: 'John Carpenter', cast: ['Jamie Lee Curtis', 'Donald Pleasence', 'Nick Castle', 'P. J. Soles'],
    cats: ['classicos', 'slasher'],
    ratings: { imdb: 7.7, rt: 96, mc: 87, lb: 3.9 },
    meters: { medo: 4, gore: 2, tensao: 5, bizarro: 1 },
    tagline: 'Doces ou travessuras? Ele não come doce.',
    synopsis: 'Quinze anos depois de matar a irmã na noite de Halloween, Michael Myers foge do sanatório e volta para a pacata Haddonfield. A babá Laurie Strode começa a notar uma figura mascarada observando de longe. Ninguém acredita nela.',
    verdict: 'Um orçamento minúsculo, uma máscara branca e uma trilha de piano que você já está ouvindo na cabeça. O slasher começa aqui.',
    art: { c: ['#1c0f07', '#e07a2b'], motif: 'slash' }
  },
  {
    id: 'a-noite-dos-mortos-vivos', title: 'A Noite dos Mortos-Vivos', original: 'Night of the Living Dead', year: 1968, runtime: 96, country: 'EUA',
    director: 'George A. Romero', cast: ["Duane Jones", "Judith O'Dea", 'Karl Hardman', 'Marilyn Eastman'],
    cats: ['classicos', 'zumbi'],
    ratings: { imdb: 7.8, rt: 95, mc: 89, lb: 3.9 },
    meters: { medo: 4, gore: 3, tensao: 4, bizarro: 2 },
    tagline: 'Os mortos voltaram. Os vivos conseguem ser bem piores.',
    synopsis: 'Os mortos voltam à vida e atacam os vivos no interior da Pensilvânia. Sete desconhecidos se trancam numa casa de fazenda e precisam sobreviver à noite, aos mortos do lado de fora e uns aos outros do lado de dentro.',
    verdict: 'Romero inventou o zumbi moderno com trocados e um subtexto político afiado como machado. O final ainda dói.',
    art: { c: ['#141414', '#bdbdbd'], motif: 'house' }
  },

  /* ───────────── Cult ───────────── */
  {
    id: 'o-massacre-da-serra-eletrica', title: 'O Massacre da Serra Elétrica', original: 'The Texas Chain Saw Massacre', year: 1974, runtime: 83, country: 'EUA',
    director: 'Tobe Hooper', cast: ['Marilyn Burns', 'Gunnar Hansen', 'Edwin Neal', 'Allen Danziger'],
    cats: ['cult', 'slasher', 'pesado'],
    ratings: { imdb: 7.4, rt: 85, mc: 78, lb: 3.9 },
    meters: { medo: 5, gore: 3, tensao: 5, bizarro: 4 },
    tagline: 'Jantar em família. Você é o prato principal.',
    synopsis: 'Cinco jovens atravessam o interior do Texas para visitar o túmulo do avô de dois deles. Dão carona a um sujeito estranho, ficam sem gasolina e resolvem pedir ajuda na casa errada. Muito errada.',
    verdict: 'Sujo, febril e cruel, parece filmado por alguém que estava lá. Quase não tem sangue, e mesmo assim você sai se sentindo imundo.',
    art: { c: ['#26170a', '#e3a33c'], motif: 'rays' }
  },
  {
    id: 'suspiria', title: 'Suspiria', original: 'Suspiria', year: 1977, runtime: 98, country: 'Itália',
    director: 'Dario Argento', cast: ['Jessica Harper', 'Stefania Casini', 'Alida Valli', 'Joan Bennett'],
    cats: ['cult', 'esdruxulo'],
    ratings: { imdb: 7.3, rt: 93, mc: 79, lb: 3.9 },
    meters: { medo: 4, gore: 4, tensao: 3, bizarro: 5 },
    tagline: 'Aula de balé com mensalidade paga em sangue.',
    synopsis: 'Uma bailarina americana chega a uma prestigiada academia de dança na Alemanha numa noite de tempestade. Alunas desaparecem, larvas caem do teto e a direção da escola parece guardar um segredo muito, muito antigo.',
    verdict: 'Um delírio em vermelho, azul e verde, com a trilha do Goblin no volume máximo. Lógica é opcional. Estilo é obrigatório.',
    art: { c: ['#30091a', '#d23a5a'], motif: 'eye' }
  },
  {
    id: 'uma-noite-alucinante-2', title: 'Uma Noite Alucinante 2', original: 'Evil Dead II', year: 1987, runtime: 84, country: 'EUA',
    director: 'Sam Raimi', cast: ['Bruce Campbell', 'Sarah Berry', 'Dan Hicks', 'Kassie Wesley'],
    cats: ['cult', 'terrir'],
    ratings: { imdb: 7.7, rt: 98, mc: 72, lb: 3.9 },
    meters: { medo: 3, gore: 5, tensao: 3, bizarro: 5 },
    tagline: 'Um homem, uma cabana e uma mão com vida própria.',
    synopsis: 'Ash leva a namorada para uma cabana isolada na floresta e encontra uma gravação que desperta demônios adormecidos. O que vem depois é uma noite de possessões, sangue de todas as cores e uma briga épica de um homem contra a própria mão.',
    verdict: 'Metade terror, metade pastelão, cem por cento Bruce Campbell. A melhor aula de como fazer alguém gritar e gargalhar no mesmo plano.',
    art: { c: ['#171b0f', '#9fbf3a'], motif: 'tree' }
  },
  {
    id: 'possessao', title: 'Possessão', original: 'Possession', year: 1981, runtime: 124, country: 'França / Alemanha Ocidental',
    director: 'Andrzej Żuławski', cast: ['Isabelle Adjani', 'Sam Neill', 'Heinz Bennent', 'Margit Carstensen'],
    cats: ['cult', 'esdruxulo', 'psicologico'],
    ratings: { imdb: 7.3, rt: 89, mc: null, lb: 4.1 },
    meters: { medo: 3, gore: 4, tensao: 4, bizarro: 5 },
    tagline: 'O divórcio mais complicado da história do cinema.',
    synopsis: 'Em Berlim Ocidental, um agente secreto volta de missão e descobre que a esposa quer o divórcio. Ele tem certeza de que existe outro homem. A verdade é bem mais estranha, e bem mais pegajosa.',
    verdict: 'Isabelle Adjani entrega uma das atuações mais insanas já filmadas, e aquela cena no metrô vai morar na sua cabeça para sempre. Inclassificável.',
    art: { c: ['#111826', '#6f8fbf'], motif: 'spiral' }
  },
  {
    id: 'hausu', title: 'Hausu', original: 'House', year: 1977, runtime: 88, country: 'Japão',
    director: 'Nobuhiko Obayashi', cast: ['Kimiko Ikegami', 'Kumiko Ohba', 'Yōko Minamida', 'Ai Matsubara'],
    cats: ['cult', 'esdruxulo', 'terrir'],
    ratings: { imdb: 7.3, rt: 89, mc: null, lb: 4.0 },
    meters: { medo: 2, gore: 3, tensao: 2, bizarro: 5 },
    tagline: 'A casa da titia está com fome. As meninas parecem lanchinhos.',
    synopsis: 'Uma colegial e seis amigas, com apelidos como Kung Fu, Melodia e Fantasia, passam as férias na casa de campo de uma tia que ela não vê há anos. A casa tem fome. O piano morde, o relógio ataca e o gato branco é o principal suspeito.',
    verdict: 'Parece um comercial de margarina dirigido por alguém em pleno sonho febril. Não existe nada parecido, e talvez nem devesse existir. Ainda bem que existe.',
    art: { c: ['#26112c', '#f29ac0'], motif: 'flower' }
  },
  {
    id: 'o-homem-de-palha', title: 'O Homem de Palha', original: 'The Wicker Man', year: 1973, runtime: 88, country: 'Reino Unido',
    director: 'Robin Hardy', cast: ['Edward Woodward', 'Christopher Lee', 'Britt Ekland', 'Diane Cilento'],
    cats: ['cult', 'folk'],
    ratings: { imdb: 7.5, rt: 89, mc: null, lb: 3.9 },
    meters: { medo: 3, gore: 1, tensao: 4, bizarro: 4 },
    tagline: 'Festival de primavera com convidado de honra.',
    synopsis: 'Um sargento escocês, devoto e certinho, viaja até uma ilha remota para investigar o desaparecimento de uma menina. Os moradores juram que ela nunca existiu. Entre canções, ritos pagãos e preparativos para a festa da colheita, ele percebe que está sendo muito bem recebido. Bem demais.',
    verdict: 'Metade musical folk, metade pesadelo pagão. O final é um dos mais famosos do cinema britânico e ainda chega como um soco.',
    art: { c: ['#231e0e', '#e2c46a'], motif: 'knot' }
  },
  {
    id: 'corrente-do-mal', title: 'Corrente do Mal', original: 'It Follows', year: 2014, runtime: 100, country: 'EUA',
    director: 'David Robert Mitchell', cast: ['Maika Monroe', 'Keir Gilchrist', 'Olivia Luccardi', 'Jake Weary'],
    cats: ['cult', 'slowburn'],
    ratings: { imdb: 6.8, rt: 95, mc: 83, lb: 3.6 },
    meters: { medo: 4, gore: 2, tensao: 5, bizarro: 2 },
    tagline: 'Ele anda devagar. Mas nunca, nunca para.',
    synopsis: 'Depois de um encontro que parecia perfeito, Jay descobre que recebeu uma maldição transmitida pelo sexo: uma entidade que pode assumir o rosto de qualquer pessoa vai segui-la, caminhando, sem parar, até alcançá-la. A única saída é passar adiante.',
    verdict: 'Premissa genial, trilha synth hipnótica e planos abertos em que você vai ficar caçando quem está andando lá no fundo. Para sempre.',
    art: { c: ['#111628', '#7d8fd6'], motif: 'lines' }
  },
  {
    id: 'fome-animal', title: 'Fome Animal', original: 'Braindead', year: 1992, runtime: 104, country: 'Nova Zelândia',
    director: 'Peter Jackson', cast: ['Timothy Balme', 'Diana Peñalver', 'Elizabeth Moody', 'Ian Watkin'],
    cats: ['cult', 'terrir', 'zumbi'],
    ratings: { imdb: 7.5, rt: 90, mc: null, lb: 3.8 },
    meters: { medo: 2, gore: 5, tensao: 3, bizarro: 5 },
    tagline: 'A mãe dele virou zumbi. Ele continua com medo dela.',
    synopsis: 'Lionel vive sob o controle da mãe dominadora em Wellington. Quando ela é mordida por um raro macaco-rato de Sumatra no zoológico, começa a apodrecer, e a morder. Lionel tenta esconder o problema no porão. O problema se multiplica.',
    verdict: 'Antes de O Senhor dos Anéis, Peter Jackson fez um dos filmes mais sangrentos da história com um cortador de grama e muito amor. Nojento e hilário.',
    art: { c: ['#260b0b', '#e05050'], motif: 'teeth' }
  },

  /* ───────────── Slasher ───────────── */
  {
    id: 'panico', title: 'Pânico', original: 'Scream', year: 1996, runtime: 111, country: 'EUA',
    director: 'Wes Craven', cast: ['Neve Campbell', 'Courteney Cox', 'David Arquette', 'Skeet Ulrich'],
    cats: ['slasher', 'terrir'],
    ratings: { imdb: 7.4, rt: 83, mc: 65, lb: 3.7 },
    meters: { medo: 3, gore: 3, tensao: 4, bizarro: 2 },
    tagline: 'Qual é o seu filme de terror favorito? Pense bem antes de responder.',
    synopsis: 'Um ano depois do assassinato da mãe, Sidney Prescott vê sua cidade pequena aterrorizada por um assassino mascarado que liga para as vítimas antes de atacar e adora um quiz sobre filmes de terror. As regras do gênero viram arma.',
    verdict: 'Craven desmonta o slasher enquanto entrega um dos melhores slashers já feitos. Esperto, engraçado e com uma cena de abertura que é aula de cinema.',
    art: { c: ['#0e111d', '#e6e6e6'], motif: 'mask' }
  },
  {
    id: 'a-hora-do-pesadelo', title: 'A Hora do Pesadelo', original: 'A Nightmare on Elm Street', year: 1984, runtime: 91, country: 'EUA',
    director: 'Wes Craven', cast: ['Heather Langenkamp', 'Robert Englund', 'John Saxon', 'Johnny Depp'],
    cats: ['slasher'],
    ratings: { imdb: 7.4, rt: 95, mc: 78, lb: 3.7 },
    meters: { medo: 4, gore: 4, tensao: 4, bizarro: 4 },
    tagline: 'Café, energético e nenhuma soneca. Boa sorte.',
    synopsis: 'Os adolescentes de uma rua tranquila de Ohio começam a ter o mesmo pesadelo com um homem desfigurado, de suéter listrado e luva com lâminas. O que ele faz nos sonhos acontece de verdade. A solução é óbvia e impossível: não dormir.',
    verdict: 'A ideia mais cruel do slasher: o assassino mora no único lugar de onde você não consegue fugir. Aqui o Freddy ainda não era piada. Era pesadelo puro.',
    art: { c: ['#1d0909', '#c9452f'], motif: 'claw' }
  },
  {
    id: 'x-a-marca-da-morte', title: 'X: A Marca da Morte', original: 'X', year: 2022, runtime: 105, country: 'EUA',
    director: 'Ti West', cast: ['Mia Goth', 'Jenna Ortega', 'Brittany Snow', 'Kid Cudi'],
    cats: ['slasher'],
    ratings: { imdb: 6.6, rt: 95, mc: 79, lb: 3.6 },
    meters: { medo: 3, gore: 4, tensao: 4, bizarro: 3 },
    tagline: 'Uma produção independente com sérios problemas de locação.',
    synopsis: 'Texas, 1979. Uma pequena equipe aluga um chalé numa fazenda isolada para rodar um filme adulto às escondidas. Os donos da fazenda, um casal de idosos, não aprovam a ideia. Ou aprovam até demais.',
    verdict: 'Ti West homenageia O Massacre da Serra Elétrica com estilo, humor ácido e uma reflexão inesperada sobre desejo e velhice. Mia Goth em dose dupla.',
    art: { c: ['#24170d', '#e3b07a'], motif: 'cross' }
  },
  {
    id: 'tucker-e-dale', title: 'Tucker e Dale Contra o Mal', original: 'Tucker & Dale vs. Evil', year: 2010, runtime: 89, country: 'Canadá / EUA',
    director: 'Eli Craig', cast: ['Alan Tudyk', 'Tyler Labine', 'Katrina Bowden', 'Jesse Moss'],
    cats: ['slasher', 'terrir'],
    ratings: { imdb: 7.5, rt: 85, mc: 65, lb: 3.7 },
    meters: { medo: 1, gore: 4, tensao: 2, bizarro: 3 },
    tagline: 'Os "assassinos" são inocentes. As vítimas, nem tanto.',
    synopsis: 'Dois caipiras de bom coração finalmente compram a cabana dos sonhos no meio do mato. Um grupo de universitários acampando ali perto decide, por puro preconceito, que eles são assassinos psicopatas. Os mal-entendidos, e os acidentes fatais, começam a se acumular.',
    verdict: 'Pega cada clichê de slasher na floresta e vira do avesso. Você vai gargalhar com mortes que não deveriam ser engraçadas. Vai mesmo.',
    art: { c: ['#1b210f', '#c7a24a'], motif: 'house' }
  },
  {
    id: 'leslie-vernon', title: 'Behind the Mask', original: 'Behind the Mask: The Rise of Leslie Vernon', year: 2006, runtime: 92, country: 'EUA',
    director: 'Scott Glosserman', cast: ['Nathan Baesel', 'Angela Goethals', 'Robert Englund', 'Zelda Rubinstein'],
    cats: ['mockumentary', 'slasher', 'terrir'],
    ratings: { imdb: 6.7, rt: 75, mc: null, lb: 3.4 },
    meters: { medo: 2, gore: 3, tensao: 3, bizarro: 3 },
    tagline: 'Os bastidores do seu slasher favorito. Inclui treino de cardio.',
    synopsis: 'Uma equipe de documentário acompanha Leslie Vernon, aspirante a assassino mascarado, enquanto ele planeja seu grande massacre com o rigor de um atleta olímpico: cardio, escolha da final girl, portas sabotadas e rotas de fuga calculadas. Tudo vai muito bem, até o documentário precisar de um final.',
    verdict: 'Uma carta de amor e uma autópsia do slasher ao mesmo tempo. Quem conhece as regras do gênero vai rir de nervoso. Depois, só de nervoso.',
    art: { c: ['#16161e', '#b0b0c8'], motif: 'grid' }
  },

  /* ───────────── Mockumentary ───────────── */
  {
    id: 'o-que-fazemos-nas-sombras', title: 'O Que Fazemos nas Sombras', original: 'What We Do in the Shadows', year: 2014, runtime: 86, country: 'Nova Zelândia',
    director: 'Taika Waititi e Jemaine Clement', cast: ['Jemaine Clement', 'Taika Waititi', 'Jonathan Brugh', 'Cori Gonzalez-Macuer'],
    cats: ['mockumentary', 'terrir'],
    ratings: { imdb: 7.7, rt: 96, mc: 76, lb: 3.9 },
    meters: { medo: 1, gore: 2, tensao: 1, bizarro: 4 },
    tagline: 'Vampiros de 300 anos discutindo quem lava a louça. De sangue.',
    synopsis: 'Uma equipe de documentário acompanha a rotina de quatro vampiros que dividem uma casa em Wellington: brigas pela louça suja de sangue, dificuldade para entrar em boates sem convite e um colega de 8 mil anos que mora no porão. A eternidade é longa, e cheia de tarefas domésticas.',
    verdict: 'A comédia de terror mais adorável da década. Você vai querer morar com eles. Não more.',
    art: { c: ['#171222', '#c7a6e0'], motif: 'moon' }
  },
  {
    id: 'lake-mungo', title: 'Lake Mungo', original: 'Lake Mungo', year: 2008, runtime: 87, country: 'Austrália',
    director: 'Joel Anderson', cast: ['Rosie Traynor', 'David Pledger', 'Martin Sharpe', 'Talia Zucker'],
    cats: ['mockumentary', 'slowburn'],
    ratings: { imdb: 6.2, rt: 94, mc: null, lb: 3.6 },
    meters: { medo: 4, gore: 0, tensao: 4, bizarro: 2 },
    tagline: 'Pause nas fotos. Olhe o fundo. Não devia ter olhado.',
    synopsis: 'Depois que a adolescente Alice Palmer se afoga numa represa, a família começa a notar coisas estranhas na casa, em fotos e em vídeos caseiros. Um documentário reconstrói o caso, e cada nova revelação é mais triste e mais arrepiante que a anterior.',
    verdict: 'Um falso documentário silencioso sobre luto que assusta mais com uma imagem granulada do que muita franquia milionária. Vai te acompanhar por dias.',
    art: { c: ['#121a1c', '#a8c0c4'], motif: 'waves' }
  },
  {
    id: 'aconteceu-perto-da-sua-casa', title: 'Aconteceu Perto da Sua Casa', original: "C'est arrivé près de chez vous", year: 1992, runtime: 95, country: 'Bélgica',
    director: 'Rémy Belvaux, André Bonzel e Benoît Poelvoorde', cast: ['Benoît Poelvoorde', 'Rémy Belvaux', 'André Bonzel'],
    cats: ['mockumentary', 'pesado', 'cult'],
    ratings: { imdb: 7.4, rt: 73, mc: null, lb: 3.8 },
    meters: { medo: 2, gore: 4, tensao: 3, bizarro: 3 },
    tagline: 'O documentário em que a equipe também vai precisar de advogado.',
    synopsis: 'Uma equipe de documentário acompanha Ben, um assassino serial carismático, falante e cheio de opiniões sobre arquitetura, poesia e o peso ideal para afundar um corpo. Aos poucos, os cineastas deixam de apenas filmar e passam a participar.',
    verdict: 'Humor negríssimo que vira o espelho para quem assiste. Você ri, se sente culpado por rir e ri de novo. Em preto e branco e sem perdão.',
    art: { c: ['#121212', '#e0e0e0'], motif: 'ring' }
  },
  {
    id: 'noroi', title: 'Noroi', original: 'Noroi: The Curse', year: 2005, runtime: 115, country: 'Japão',
    director: 'Kōji Shiraishi', cast: ['Jin Muraki', 'Rio Kanno', 'Marika Matsumoto', 'Satoru Jitsunashi'],
    cats: ['mockumentary', 'foundfootage', 'cult'],
    ratings: { imdb: 6.6, rt: null, mc: null, lb: 3.8 },
    meters: { medo: 5, gore: 2, tensao: 5, bizarro: 4 },
    tagline: 'Todas as pistas levam ao mesmo lugar. Você não quer ir lá.',
    synopsis: 'Um documentarista especializado em fenômenos paranormais investiga casos que parecem não ter relação nenhuma: uma vizinha com barulhos estranhos em casa, uma menina com poderes psíquicos, um homem que cobre o apartamento com papel-alumínio. Aos poucos, tudo aponta para um demônio antigo chamado Kagutaba.',
    verdict: 'O santo graal do found footage japonês. Começa como programa sensacionalista de TV e vai se fechando como uma armadilha. Cult absoluto.',
    art: { c: ['#18140f', '#c9b48a'], motif: 'knot' }
  },

  /* ───────────── Found footage ───────────── */
  {
    id: 'a-bruxa-de-blair', title: 'A Bruxa de Blair', original: 'The Blair Witch Project', year: 1999, runtime: 81, country: 'EUA',
    director: 'Daniel Myrick e Eduardo Sánchez', cast: ['Heather Donahue', 'Michael C. Williams', 'Joshua Leonard'],
    cats: ['foundfootage', 'slowburn'],
    ratings: { imdb: 6.5, rt: 86, mc: 81, lb: 3.2 },
    meters: { medo: 4, gore: 0, tensao: 4, bizarro: 2 },
    tagline: 'Três estudantes, um mapa e nenhum senso de direção.',
    synopsis: 'Em 1994, três estudantes de cinema entraram numa floresta de Maryland para gravar um documentário sobre uma lenda local. Nunca mais foram vistos. Um ano depois, encontraram o material que eles filmaram.',
    verdict: 'Mudou o cinema com uma câmera de mão, um bosque e a sua imaginação fazendo o resto. O monstro é o que você não vê. E o mapa que alguém jogou no rio.',
    art: { c: ['#12170f', '#a6b08a'], motif: 'knot' }
  },
  {
    id: 'rec', title: '[REC]', original: '[REC]', year: 2007, runtime: 78, country: 'Espanha',
    director: 'Jaume Balagueró e Paco Plaza', cast: ['Manuela Velasco', 'Ferran Terraza', 'Pablo Rosso', 'Jorge-Yamam Serrano'],
    cats: ['foundfootage', 'zumbi', 'claustrofobico'],
    ratings: { imdb: 7.4, rt: 90, mc: null, lb: 3.7 },
    meters: { medo: 5, gore: 4, tensao: 5, bizarro: 3 },
    tagline: 'Reportagem ao vivo. O "ao vivo" é otimista.',
    synopsis: 'Uma repórter de TV e seu cinegrafista acompanham o plantão noturno de uma equipe de bombeiros. Um chamado de rotina leva todos a um prédio residencial em Barcelona. Então as autoridades lacram o prédio. Com todo mundo dentro.',
    verdict: 'Setenta e oito minutos de adrenalina sem respiro. O último ato, em visão noturna, está entre os momentos mais apavorantes do gênero.',
    art: { c: ['#1d0a0a', '#d43a3a'], motif: 'circle' }
  },
  {
    id: 'atividade-paranormal', title: 'Atividade Paranormal', original: 'Paranormal Activity', year: 2007, runtime: 86, country: 'EUA',
    director: 'Oren Peli', cast: ['Katie Featherston', 'Micah Sloat'],
    cats: ['foundfootage'],
    ratings: { imdb: 6.3, rt: 83, mc: 68, lb: 3.0 },
    meters: { medo: 4, gore: 0, tensao: 4, bizarro: 1 },
    tagline: 'Uma câmera, um casal e um corredor escuro. O pior é quando nada acontece.',
    synopsis: 'Katie diz que é perseguida por uma presença desde criança. O namorado, Micah, compra uma câmera para filmar o casal dormindo e provar, ou desmentir, a história. Ele vai conseguir provar.',
    verdict: 'Feito com troco de padaria, provou que uma porta se mexendo sozinha assusta mais que qualquer monstro. Hoje você vai olhar diferente para o seu corredor.',
    art: { c: ['#0c0f17', '#8aa0c8'], motif: 'door' }
  },
  {
    id: 'host', title: 'Host', original: 'Host', year: 2020, runtime: 57, country: 'Reino Unido',
    director: 'Rob Savage', cast: ['Haley Bishop', 'Jemma Moore', 'Emma Louise Webb', 'Radina Drandova'],
    cats: ['foundfootage', 'claustrofobico'],
    ratings: { imdb: 6.0, rt: 99, mc: 73, lb: 3.3 },
    meters: { medo: 4, gore: 1, tensao: 4, bizarro: 2 },
    tagline: 'Sua chamada foi encerrada. Por alguém do outro lado.',
    synopsis: 'Em plena quarentena, seis amigas fazem uma sessão espírita por videochamada para passar o tempo. Uma delas não leva nada a sério. Algo do outro lado leva.',
    verdict: 'Gravado durante a pandemia, por videochamada, em menos de uma hora de duração. E assusta mais do que muito filme com o dobro do tempo.',
    art: { c: ['#0d1117', '#5aa0d0'], motif: 'grid' }
  },

  /* ───────────── Zumbi ───────────── */
  {
    id: 'despertar-dos-mortos', title: 'Despertar dos Mortos', original: 'Dawn of the Dead', year: 1978, runtime: 127, country: 'EUA / Itália',
    director: 'George A. Romero', cast: ['David Emge', 'Ken Foree', 'Scott H. Reiniger', 'Gaylen Ross'],
    cats: ['zumbi', 'cult'],
    ratings: { imdb: 7.9, rt: 93, mc: 71, lb: 3.9 },
    meters: { medo: 3, gore: 4, tensao: 4, bizarro: 2 },
    tagline: 'Os mortos voltaram. Direto pro shopping.',
    synopsis: 'Com os mortos tomando conta dos Estados Unidos, quatro sobreviventes se refugiam num shopping center. Lá dentro tem comida, roupa, armas e tudo que o dinheiro pode comprar. Os zumbis também aparecem. Afinal, o hábito de ir ao shopping não morre.',
    verdict: 'Sátira ao consumismo, ação, gore e um humor macabro que influenciou tudo que veio depois. Romero no auge.',
    art: { c: ['#1b120b', '#d9a04a'], motif: 'stairs' }
  },
  {
    id: 'exterminio', title: 'Extermínio', original: '28 Days Later', year: 2002, runtime: 113, country: 'Reino Unido',
    director: 'Danny Boyle', cast: ['Cillian Murphy', 'Naomie Harris', 'Brendan Gleeson', 'Christopher Eccleston'],
    cats: ['zumbi'],
    ratings: { imdb: 7.5, rt: 87, mc: 73, lb: 3.7 },
    meters: { medo: 4, gore: 4, tensao: 5, bizarro: 2 },
    tagline: 'Acordou do coma. Devia ter continuado dormindo.',
    synopsis: 'Um mensageiro acorda do coma num hospital de Londres e encontra a cidade completamente vazia. Vinte e oito dias antes, um vírus que provoca fúria assassina escapou de um laboratório. Os infectados não andam. Eles correm.',
    verdict: 'Câmera digital suja, Londres deserta e infectados velocistas. Reinventou o filme de zumbi para o século 21.',
    art: { c: ['#1a0e0e', '#b8463a'], motif: 'cross' }
  },
  {
    id: 'invasao-zumbi', title: 'Invasão Zumbi', original: 'Busanhaeng (Train to Busan)', year: 2016, runtime: 118, country: 'Coreia do Sul',
    director: 'Yeon Sang-ho', cast: ['Gong Yoo', 'Jung Yu-mi', 'Ma Dong-seok', 'Kim Su-an'],
    cats: ['zumbi', 'claustrofobico'],
    ratings: { imdb: 7.6, rt: 94, mc: 72, lb: 3.9 },
    meters: { medo: 4, gore: 3, tensao: 5, bizarro: 1 },
    tagline: 'Próxima parada: lugar nenhum.',
    synopsis: 'Um gestor de investimentos viciado em trabalho embarca com a filha pequena num trem-bala de Seul para Busan. Um surto zumbi se espalha pelo país, e pelo trem. Vagão por vagão, os passageiros precisam decidir quem merece ser salvo.',
    verdict: 'Ação claustrofóbica sem freio e, quando você menos espera, lágrimas. Muitas. Leve lenço e sangue frio.',
    art: { c: ['#0d171f', '#a0c4d8'], motif: 'lines' }
  },
  {
    id: 'todo-mundo-quase-morto', title: 'Todo Mundo Quase Morto', original: 'Shaun of the Dead', year: 2004, runtime: 99, country: 'Reino Unido',
    director: 'Edgar Wright', cast: ['Simon Pegg', 'Nick Frost', 'Kate Ashfield', 'Lucy Davis'],
    cats: ['zumbi', 'terrir'],
    ratings: { imdb: 7.9, rt: 92, mc: 76, lb: 4.0 },
    meters: { medo: 2, gore: 3, tensao: 2, bizarro: 3 },
    tagline: 'Plano de sobrevivência: ir pro pub e esperar passar.',
    synopsis: 'Shaun, vendedor de eletrônicos sem rumo, decide arrumar a vida: reconquistar a namorada, se acertar com a mãe e encarar o padrasto. O apocalipse zumbi começa e ele quase não percebe. O plano de emergência? Ir ao pub e esperar a poeira baixar.',
    verdict: 'A melhor comédia romântica com zumbis já feita, e também um ótimo filme de zumbi. Edgar Wright não desperdiça um plano.',
    art: { c: ['#18120e', '#d8c08a'], motif: 'window' }
  },

  /* ───────────── Terrir ───────────── */
  {
    id: 'o-segredo-da-cabana', title: 'O Segredo da Cabana', original: 'The Cabin in the Woods', year: 2011, runtime: 95, country: 'EUA',
    director: 'Drew Goddard', cast: ['Kristen Connolly', 'Chris Hemsworth', 'Fran Kranz', 'Richard Jenkins'],
    cats: ['terrir', 'esdruxulo'],
    ratings: { imdb: 7.0, rt: 92, mc: 72, lb: 3.7 },
    meters: { medo: 2, gore: 4, tensao: 3, bizarro: 5 },
    tagline: 'Você já viu esse filme. Não, você não viu esse filme.',
    synopsis: 'Cinco universitários passam o fim de semana numa cabana isolada na floresta. Você já sabe como essa história termina. Ou acha que sabe, porque alguém, em algum lugar, está assistindo e mexendo em todos os botões.',
    verdict: 'Uma brincadeira com todos os clichês do gênero que termina num terceiro ato tão insano que parece presente de Natal para fã de terror.',
    art: { c: ['#101812', '#86c08a'], motif: 'grid' }
  },
  {
    id: 'casamento-sangrento', title: 'Casamento Sangrento', original: 'Ready or Not', year: 2019, runtime: 95, country: 'EUA',
    director: 'Matt Bettinelli-Olpin e Tyler Gillett', cast: ['Samara Weaving', 'Adam Brody', "Mark O'Brien", 'Andie MacDowell'],
    cats: ['terrir'],
    ratings: { imdb: 6.8, rt: 89, mc: 64, lb: 3.6 },
    meters: { medo: 2, gore: 4, tensao: 4, bizarro: 3 },
    tagline: 'Acha sua sogra difícil? Espera até conhecer essa.',
    synopsis: 'Na noite do casamento, Grace descobre que a família riquíssima do noivo tem uma tradição: todo novo membro precisa jogar um jogo à meia-noite. Ela tira a carta do esconde-esconde. A família vai procurá-la. Armada.',
    verdict: 'Uma sátira afiada sobre os ricos, com uma noiva ensanguentada que vai virar sua heroína. Você ri muito, se assusta um pouco e torce o tempo todo.',
    art: { c: ['#191315', '#e8e0d8'], motif: 'ring' }
  },

  /* ───────────── Sensações ───────────── */
  {
    id: 'hereditario', title: 'Hereditário', original: 'Hereditary', year: 2018, runtime: 127, country: 'EUA',
    director: 'Ari Aster', cast: ['Toni Collette', 'Alex Wolff', 'Milly Shapiro', 'Gabriel Byrne'],
    cats: ['psicologico', 'pesado'],
    ratings: { imdb: 7.3, rt: 90, mc: 87, lb: 3.9 },
    meters: { medo: 5, gore: 4, tensao: 5, bizarro: 4 },
    tagline: 'Terapia familiar não resolveria. Nada resolveria.',
    synopsis: 'Depois da morte da avó, uma matriarca reservada e cheia de segredos, a família Graham começa a desmoronar. Annie, artista que constrói casas em miniatura, sente que herdou algo além da casa. E está certa.',
    verdict: 'Um drama sobre luto que vira o pesadelo mais devastador da década. Toni Collette merecia todos os prêmios. Você vai merecer um abraço depois.',
    art: { c: ['#1c120d', '#c08a5a'], motif: 'house' }
  },
  {
    id: 'o-babadook', title: 'O Babadook', original: 'The Babadook', year: 2014, runtime: 94, country: 'Austrália',
    director: 'Jennifer Kent', cast: ['Essie Davis', 'Noah Wiseman', 'Hayley McElhinney', 'Daniel Henshall'],
    cats: ['psicologico'],
    ratings: { imdb: 6.8, rt: 98, mc: 86, lb: 3.6 },
    meters: { medo: 4, gore: 1, tensao: 4, bizarro: 3 },
    tagline: 'A historinha de ninar que vai tirar o seu sono.',
    synopsis: 'Amelia cria sozinha o filho de seis anos desde a morte do marido, e está exausta. Uma noite aparece na estante um livro infantil de dobraduras chamado "Mister Babadook". Ninguém sabe de onde ele veio. E ele não quer ir embora.',
    verdict: 'Um monstro de papel que, no fundo, é um retrato cortante do luto e da exaustão materna. Assustador e humano na mesma medida.',
    art: { c: ['#0f1317', '#b8c0c8'], motif: 'claw' }
  },
  {
    id: 'o-farol', title: 'O Farol', original: 'The Lighthouse', year: 2019, runtime: 109, country: 'EUA / Canadá',
    director: 'Robert Eggers', cast: ['Robert Pattinson', 'Willem Dafoe', 'Valeriia Karaman'],
    cats: ['psicologico', 'esdruxulo', 'claustrofobico'],
    ratings: { imdb: 7.4, rt: 90, mc: 83, lb: 3.9 },
    meters: { medo: 3, gore: 2, tensao: 4, bizarro: 5 },
    tagline: 'Dois homens, uma ilha e zero sanidade. Respeite as gaivotas.',
    synopsis: 'Fim do século 19. Dois faroleiros são deixados numa ilha remota da Nova Inglaterra para um turno de quatro semanas. A tempestade chega, o barco não vem, a bebida aumenta e a sanidade diminui. E a luz no topo do farol parece guardar alguma coisa.',
    verdict: 'Em preto e branco e num formato quase quadrado, Eggers prende você na ilha junto com eles. Delirante, sujo, mitológico e às vezes muito engraçado.',
    art: { c: ['#111111', '#d8d8d8'], motif: 'rays' }
  },
  {
    id: 'corra', title: 'Corra!', original: 'Get Out', year: 2017, runtime: 104, country: 'EUA',
    director: 'Jordan Peele', cast: ['Daniel Kaluuya', 'Allison Williams', 'Catherine Keener', 'Bradley Whitford'],
    cats: ['psicologico'],
    ratings: { imdb: 7.8, rt: 98, mc: 85, lb: 4.0 },
    meters: { medo: 3, gore: 2, tensao: 5, bizarro: 3 },
    tagline: 'Um fim de semana na casa dos sogros. Cuidado com o chá.',
    synopsis: 'Chris, um fotógrafo negro, viaja para conhecer os pais da namorada branca numa propriedade no interior. A família é educada, progressista e não para de dizer o quanto o admira. Os empregados da casa são estranhos. As sessões de hipnose da sogra, mais ainda.',
    verdict: 'Peele usou o terror para falar de racismo com precisão cirúrgica e um humor desconfortável. Clássico instantâneo.',
    art: { c: ['#130f11', '#c8a0a0'], motif: 'spiral' }
  },
  {
    id: 'martires', title: 'Mártires', original: 'Martyrs', year: 2008, runtime: 99, country: 'França / Canadá',
    director: 'Pascal Laugier', cast: ['Morjana Alaoui', 'Mylène Jampanoï', 'Catherine Bégin'],
    cats: ['pesado'],
    ratings: { imdb: 7.0, rt: 65, mc: null, lb: 3.6 },
    meters: { medo: 4, gore: 5, tensao: 5, bizarro: 4 },
    tagline: 'Não é um filme. É um teste de resistência.',
    synopsis: 'Quinze anos depois de escapar do cativeiro onde foi torturada, Lucie acredita ter encontrado os responsáveis. Ao lado da amiga Anna, ela bate à porta de uma família aparentemente comum. O que começa como vingança vira algo muito pior.',
    verdict: 'Um dos filmes mais extremos do novo terror francês, e um dos mais perturbadores já feitos. Recomendamos com o mesmo cuidado com que se recomenda pimenta-fantasma.',
    art: { c: ['#190d0d', '#c8b8a8'], motif: 'eye' }
  },
  {
    id: 'audicao', title: 'Audição', original: 'Ōdishon (Audition)', year: 1999, runtime: 115, country: 'Japão',
    director: 'Takashi Miike', cast: ['Ryo Ishibashi', 'Eihi Shiina', 'Tetsu Sawaki', 'Jun Kunimura'],
    cats: ['pesado', 'slowburn'],
    ratings: { imdb: 7.1, rt: 81, mc: null, lb: 3.8 },
    meters: { medo: 4, gore: 5, tensao: 4, bizarro: 4 },
    tagline: 'O pior primeiro encontro do cinema japonês.',
    synopsis: 'Viúvo há sete anos, um produtor de TV aceita a ideia de um amigo: organizar uma falsa audição de elenco para conhecer uma nova esposa. Ele se encanta por Asami, uma jovem delicada e reservada. O passado dela não tem nada de delicado.',
    verdict: 'Começa como um drama romântico lento e tranquilo. Você vai baixar a guarda. É exatamente isso que o Miike quer.',
    art: { c: ['#15110e', '#e8d8c0'], motif: 'slash' }
  },
  {
    id: 'abismo-do-medo', title: 'Abismo do Medo', original: 'The Descent', year: 2005, runtime: 99, country: 'Reino Unido',
    director: 'Neil Marshall', cast: ['Shauna Macdonald', 'Natalie Mendoza', 'Alex Reid', 'MyAnna Buring'],
    cats: ['claustrofobico', 'pesado'],
    ratings: { imdb: 7.2, rt: 86, mc: 71, lb: 3.6 },
    meters: { medo: 5, gore: 4, tensao: 5, bizarro: 3 },
    tagline: 'Espeleologia: o hobby que ninguém deveria ter.',
    synopsis: 'Um ano depois de uma tragédia pessoal, Sarah se junta às amigas para explorar um sistema de cavernas nos Apalaches. Um desabamento bloqueia a saída. Elas descobrem que a caverna não está em mapa nenhum. E que não estão sozinhas.',
    verdict: 'Já seria apavorante só com os túneis apertados e a escuridão. Aí aparecem os moradores. Talvez o filme mais claustrofóbico já feito.',
    art: { c: ['#130908', '#c84a2a'], motif: 'egg' }
  },
  {
    id: 'midsommar', title: 'Midsommar: O Mal Não Espera a Noite', original: 'Midsommar', year: 2019, runtime: 148, country: 'EUA / Suécia',
    director: 'Ari Aster', cast: ['Florence Pugh', 'Jack Reynor', 'William Jackson Harper', 'Will Poulter'],
    cats: ['folk', 'psicologico'],
    ratings: { imdb: 7.1, rt: 83, mc: 72, lb: 3.8 },
    meters: { medo: 3, gore: 4, tensao: 4, bizarro: 5 },
    tagline: 'Terror em plena luz do dia, com coroa de flores e fim de namoro.',
    synopsis: 'Ainda devastada por uma tragédia familiar, Dani acompanha o namorado distante e os amigos dele numa viagem a uma comunidade rural da Suécia, que celebra um festival de verão que só acontece a cada 90 anos. O sol não se põe. As flores são lindas. As tradições, nem tanto.',
    verdict: 'Ari Aster prova que dá para apavorar sem uma única sombra. O filme de término de namoro mais catártico da história. Talvez não assista com o seu.',
    art: { c: ['#1b2112', '#f2e2a0'], motif: 'flower' }
  },
  {
    id: 'a-bruxa', title: 'A Bruxa', original: 'The Witch', year: 2015, runtime: 92, country: 'EUA / Canadá',
    director: 'Robert Eggers', cast: ['Anya Taylor-Joy', 'Ralph Ineson', 'Kate Dickie', 'Harvey Scrimshaw'],
    cats: ['folk', 'slowburn'],
    ratings: { imdb: 6.9, rt: 91, mc: 83, lb: 3.7 },
    meters: { medo: 4, gore: 2, tensao: 4, bizarro: 3 },
    tagline: 'O bode da família tem uma proposta deliciosa.',
    synopsis: 'Nova Inglaterra, década de 1630. Expulsa de uma colônia puritana, uma família vai viver isolada na beira de uma floresta. O bebê some. A colheita apodrece. E as suspeitas da família começam a cair sobre a filha mais velha, Thomasin.',
    verdict: 'Pesquisado nos mínimos detalhes, falado em inglês arcaico e iluminado à luz de vela. Um conto de fadas puritano que vai apodrecendo devagar.',
    art: { c: ['#13110d', '#a89878'], motif: 'moon' }
  },
  {
    id: 'o-lamento', title: 'O Lamento', original: 'Goksung (The Wailing)', year: 2016, runtime: 156, country: 'Coreia do Sul',
    director: 'Na Hong-jin', cast: ['Kwak Do-won', 'Hwang Jung-min', 'Jun Kunimura', 'Chun Woo-hee'],
    cats: ['folk', 'slowburn', 'pesado'],
    ratings: { imdb: 7.4, rt: 99, mc: 81, lb: 4.0 },
    meters: { medo: 5, gore: 4, tensao: 5, bizarro: 4 },
    tagline: 'Duas horas e meia sem saber em quem confiar. Spoiler: ninguém.',
    synopsis: 'Num vilarejo nas montanhas da Coreia do Sul, uma série de mortes brutais coincide com a chegada de um forasteiro japonês misterioso. Um policial atrapalhado começa a investigar, até que a própria filha apresenta os mesmos sintomas. Daí em diante, em quem acreditar?',
    verdict: 'Começa quase como comédia policial e termina como um dos pesadelos mais complexos do cinema asiático. Longo, sim. Você não vai sentir.',
    art: { c: ['#18140f', '#9a8a6a'], motif: 'waves' }
  }
];
