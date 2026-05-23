// ============================================================
//  🍗 BONELEE BOT - Discord Role Quiz Bot
//  Requiere: Node.js 18+, discord.js v14
//  npm install discord.js dotenv
// ============================================================

const { Client, GatewayIntentBits, Partials, EmbedBuilder,
        ActionRowBuilder, ButtonBuilder, ButtonStyle,
        StringSelectMenuBuilder, StringSelectMenuOptionBuilder,
        Events, PermissionsBitField } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
  ],
  partials: [Partials.Channel, Partials.Message],
});

// ─────────────────────────────────────────────
//  CONFIGURACIÓN  (edita estos valores)
// ─────────────────────────────────────────────
const CONFIG = {
  VERIFIED_ROLE_NAME: 'Verificado',       // Rol base que permite ver el servidor
  QUARANTINE_CHANNEL: 'bienvenida',       // Canal donde aparecen los nuevos
  QUIZ_CHANNEL_PREFIX: 'test-bonelee-',   // Se crea un canal temporal por usuario
  // IDs de roles por nombre (el bot los busca automáticamente)
  ROLES: {
    buffalo:    '🔥 Boneless Buffalo',
    bbq:        '🍯 Boneless BBQ',
    mango:      '🥭 Mango Habanero',
    parmesano:  '🧀 Queso Parmesano',
    lemon:      '🍋 Lemon Pepper',
    ranch:      '🥛 Aderezo Ranch',
    picante:    '🌶️ Aderezo Picante',
    verdura:    '🥕 Las Verduras',
  },
};

// ─────────────────────────────────────────────
//  PREGUNTAS DEL TEST (10 preguntas)
// ─────────────────────────────────────────────
const QUESTIONS = [
  // ── PREGUNTA 1 ──────────────────────────────
  {
    id: 'q1',
    category: '🎮 Modo Gamer',
    text: '¿Qué haces cuando vas perdiendo en un juego online y quedan 5 minutos para que termine la partida?',
    options: [
      { label: '💀 Me desconecto. No tiene caso seguir.', value: 'a', score: { buffalo: 3, picante: 2 } },
      { label: '😤 Me quedo pero toxiqueo al equipo en el chat.', value: 'b', score: { buffalo: 2, picante: 3 } },
      { label: '😤 Me quedo, pierdo, y aprendo pa la próxima.', value: 'c', score: { lemon: 2, ranch: 2 } },
      { label: '🤝 Animo al equipo y buscamos el remontón.', value: 'd', score: { bbq: 3, ranch: 3 } },
    ],
  },
  // ── PREGUNTA 2 ──────────────────────────────
  {
    id: 'q2',
    category: '🎮 Juegos Favoritos',
    text: '¿Cuál de estos juegos te representa más?',
    options: [
      { label: '🪂 Fortnite – a construir y eliminar', value: 'a', score: { buffalo: 2, mango: 2 } },
      { label: '🔪 Dead by Daylight – asesino o superviviente, no hay término medio', value: 'b', score: { mango: 3, picante: 2 } },
      { label: '⚔️ League of Legends – estrategia y algo de toxicidad', value: 'c', score: { buffalo: 3, picante: 1 } },
      { label: '🏃 Fall Guys – caos puro pero sin enojos', value: 'd', score: { bbq: 2, lemon: 2, verdura: 2 } },
      { label: '💀 Repo – terror cooperativo con los cuates', value: 'e', score: { bbq: 3, ranch: 2 } },
      { label: '🚫 No juego ninguno de esos', value: 'f', score: { verdura: 3, ranch: 1 } },
    ],
  },
  // ── PREGUNTA 3 ──────────────────────────────
  {
    id: 'q3',
    category: '🎵 Vibra Musical',
    text: '¿Cuál es tu género musical cuando andas en modo "este es mi ambiente"?',
    options: [
      { label: '🤘 Rock / Metal – sin filtros', value: 'a', score: { buffalo: 3, picante: 2 } },
      { label: '🎤 Reggaetón / Trap – dale que dale', value: 'b', score: { mango: 2, buffalo: 1 } },
      { label: '🌸 K-Pop / Pop – las vibras buenas', value: 'c', score: { bbq: 2, ranch: 2, lemon: 2 } },
      { label: '🎻 Cumbias / Rancheras – familia y carnitas', value: 'd', score: { verdura: 3, bbq: 1 } },
      { label: '🧘 Lo-fi / Indie – tranqui y en mi mundo', value: 'e', score: { lemon: 3, ranch: 2, parmesano: 1 } },
    ],
  },
  // ── PREGUNTA 4 ──────────────────────────────
  {
    id: 'q4',
    category: '🧠 Psicología Gamer',
    text: 'Tu team acaba de cometer un error enorme y pierden el juego. ¿Cuál es tu reacción HONESTA?',
    options: [
      { label: '🤬 Los puteo en el chat, eso les pasa por noobs.', value: 'a', score: { buffalo: 3, picante: 3 } },
      { label: '😤 Me callo pero internamente les mando vibras malas.', value: 'b', score: { mango: 2, buffalo: 1 } },
      { label: '🫡 GG, todos cometemos errores, next.', value: 'c', score: { ranch: 3, lemon: 2 } },
      { label: '😂 Me río del desastre y propongo revancha.', value: 'd', score: { bbq: 3, lemon: 1 } },
      { label: '🤗 Consuelo al que se equivocó porque le pasa a todos.', value: 'e', score: { bbq: 2, parmesano: 3, ranch: 2 } },
    ],
  },
  // ── PREGUNTA 5 ──────────────────────────────
  {
    id: 'q5',
    category: '🎁 Generosidad',
    text: 'Un cuate tuyo quiere un juego que cuesta $15 dólares pero anda sin feria. Tú sí tienes. ¿Qué haces?',
    options: [
      { label: '🎁 Se lo regalo sin pensarlo dos veces.', value: 'a', score: { bbq: 3, parmesano: 3 } },
      { label: '🤝 Se lo regalo si me presta dinero después.', value: 'b', score: { lemon: 2, ranch: 1 } },
      { label: '🔎 Le mando links de ofertas para que él lo compre.', value: 'c', score: { ranch: 2, verdura: 2 } },
      { label: '😅 Le digo que está muy caro y que espere el sale.', value: 'd', score: { verdura: 3, mango: 1 } },
      { label: '💀 Nah, que trabaje.', value: 'e', score: { buffalo: 3, picante: 2 } },
    ],
  },
  // ── PREGUNTA 6 ──────────────────────────────
  {
    id: 'q6',
    category: '👀 Llamar la Atención',
    text: '¿Cómo te describes en un grupo de amigos o en el servidor?',
    options: [
      { label: '📣 Soy el alma de la fiesta, todo el mundo me conoce.', value: 'a', score: { buffalo: 2, mango: 2, bbq: 1 } },
      { label: '😎 Caigo bien pero no necesito spotlight, soy discreto.', value: 'b', score: { lemon: 3, ranch: 2 } },
      { label: '🌟 Me gusta brillar cuando tengo algo bueno que aportar.', value: 'c', score: { parmesano: 3, bbq: 2 } },
      { label: '🧘 Prefiero observar y hablar cuando vale la pena.', value: 'd', score: { verdura: 3, ranch: 1 } },
      { label: '🔥 Hago cosas random solo pa que hablen de mí.', value: 'e', score: { buffalo: 3, picante: 2 } },
    ],
  },
  // ── PREGUNTA 7 ──────────────────────────────
  {
    id: 'q7',
    category: '⚡ Fortnite Check',
    text: '¿Cuál es tu estilo cuando juegas Fortnite (o lo jugarías)?',
    options: [
      { label: '🏗️ Builder pro, mi base es una obra de arte.', value: 'a', score: { parmesano: 2, lemon: 2 } },
      { label: '🔫 Rush agresivo, no construyo, elimino.', value: 'b', score: { buffalo: 3, mango: 2 } },
      { label: '🤝 Ayudo al equipo y comparto materiales.', value: 'c', score: { bbq: 3, ranch: 2 } },
      { label: '🤣 Me caigo en el primer salto pero me río mucho.', value: 'd', score: { bbq: 1, verdura: 2, lemon: 1 } },
      { label: '🚫 No juego Fortnite.', value: 'e', score: { verdura: 1 } },
    ],
  },
  // ── PREGUNTA 8 ──────────────────────────────
  {
    id: 'q8',
    category: '🔪 Dead by Daylight Check',
    text: 'Si juegas Dead by Daylight, ¿cuál es tu rol favorito?',
    options: [
      { label: '😈 Asesino – me encanta cazar y hacer sufrir.', value: 'a', score: { buffalo: 2, mango: 3, picante: 2 } },
      { label: '🏃 Superviviente – escapar es el mayor rush.', value: 'b', score: { lemon: 2, ranch: 2 } },
      { label: '🛠️ Superviviente de soporte – reparo gens y salvo a todos.', value: 'c', score: { bbq: 3, parmesano: 2 } },
      { label: '😱 Me da miedo pero lo jugaría con amigos.', value: 'd', score: { ranch: 1, verdura: 2 } },
      { label: '🚫 No juego Dead by Daylight.', value: 'e', score: { verdura: 1 } },
    ],
  },
  // ── PREGUNTA 9 ──────────────────────────────
  {
    id: 'q9',
    category: '⚔️ League of Legends Check',
    text: '¿Cuál es tu relación con League of Legends?',
    options: [
      { label: '🏆 Main competitivo, voy a ranked siempre.', value: 'a', score: { buffalo: 2, mango: 2 } },
      { label: '😤 Lo juego y me enojo pero no puedo dejar de jugar.', value: 'b', score: { buffalo: 3, picante: 3 } },
      { label: '😎 Casual, solo normals con cuates.', value: 'c', score: { lemon: 2, bbq: 2 } },
      { label: '🎉 Support main porque me gusta ver a mi ADC feliz.', value: 'd', score: { parmesano: 3, bbq: 2, ranch: 1 } },
      { label: '🚫 No juego LoL.', value: 'e', score: { verdura: 1 } },
    ],
  },
  // ── PREGUNTA 10 ──────────────────────────────
  {
    id: 'q10',
    category: '💫 La Pregunta Final',
    text: 'Tus amigos te describirían como...',
    options: [
      { label: '🔥 "Es muy enojón pero chido, le queremos."', value: 'a', score: { buffalo: 4, picante: 2 } },
      { label: '🌶️ "Siempre de malas pero tiene su chiste."', value: 'b', score: { picante: 4, mango: 2 } },
      { label: '🍯 "El más dulce y buena onda del grupo."', value: 'c', score: { bbq: 4, ranch: 2 } },
      { label: '🍋 "Tranquilo, relajado, siempre en su mood."', value: 'd', score: { lemon: 4, parmesano: 2 } },
      { label: '🧀 "El que siempre aporta algo especial al grupo."', value: 'e', score: { parmesano: 4, bbq: 1 } },
      { label: '🥕 "Ahí está, es parte del grupo pero casi no habla."', value: 'f', score: { verdura: 4, ranch: 1 } },
    ],
  },
];

// ─────────────────────────────────────────────
//  DEFINICIÓN DE ROLES Y SUS CARACTERÍSTICAS
// ─────────────────────────────────────────────
const ROLE_PROFILES = {
  buffalo: {
    name: '🔥 Boneless Buffalo',
    emoji: '🔥',
    color: 0xFF4500,
    description: '**Personalidad:** Eres el jugador más intenso del servidor. Te enojas fácil cuando pierdes, pero la gente igual quiere jugar contigo porque eres auténtico y sin filtros. Tu honestidad brutal es tu superpoder... y tu peor enemigo. Nunca le das la vuelta a nada: si algo te molesta, lo dices. Intenso por fuera, leal por dentro.\n\n**En el server:** El primero en proponer partidas, el primero en quejarse si algo sale mal. La gente aprende a no tomarte tan en serio pero te quieren igual. Eres quien pone energía a todo.\n\n**Debilidad:** Tu tilt es legendario. Un solo report y ya mandaste al equipo a volar.\n\n**Frase:** *"¿Por qué nadie cubre???"*',
    image_file: 'buffalo.jpg',
    games: ['Fortnite (rush mode)', 'League of Legends (ranked)', 'Dead by Daylight (asesino)'],
    music: ['Rock', 'Metal', 'Reggaetón intenso'],
  },
  bbq: {
    name: '🍯 Boneless BBQ',
    emoji: '🍯',
    color: 0x8B4513,
    description: '**Personalidad:** Eres el sabor que todo el mundo disfruta pero pocos piden primero. Dulce, tranquilo, generoso. Eres quien carga el equipo en silencio y se alegra genuinamente cuando los demás ganan. Tu vibra es tan buena que sana el ambiente aunque haya tóxicos a tu alrededor. La gente que te descubre ya no te suelta.\n\n**En el server:** El moderador natural, el que da la bienvenida, el que regala juegos sin esperar nada. Tu nombre aparece en los "gracias" de todos.\n\n**Debilidad:** A veces eres demasiado bueno y no te defiendes cuando deberías.\n\n**Frase:** *"GG, buen intento a todos. ¿Revancha?"*',
    image_file: 'bbq.jpg',
    games: ['Repo (terror coop)', 'Fall Guys', 'Fortnite (team support)'],
    music: ['K-Pop', 'Pop', 'Indie'],
  },
  mango: {
    name: '🥭 Mango Habanero',
    emoji: '🥭',
    color: 0xFF6B00,
    description: '**Personalidad:** Impredecible. Eres la combinación perfecta de dulce y peligroso. Cuando estás de buenas eres el más divertido del server, pero cuando algo te molesta, explota de forma épica. Tus reacciones son meme material. La gente nunca sabe qué esperar de ti y eso los mantiene pegados.\n\n**En el server:** Creas los momentos más memorables. Los clips graciosos son tuyos, los momentos de "¿qué le pasa?" también. Chaos mode activado.\n\n**Debilidad:** Tu estado de ánimo cambia más rápido que el ping en ranked.\n\n**Frase:** *"Amor y odio al mismo tiempo, ese soy yo."*',
    image_file: 'mango.jpg',
    games: ['Dead by Daylight (asesino)', 'Fortnite (eliminaciones)', 'LoL (mid lane agresivo)'],
    music: ['Reggaetón', 'Trap', 'Metal cuando se enoja'],
  },
  parmesano: {
    name: '🧀 Queso Parmesano',
    emoji: '🧀',
    color: 0xFFD700,
    description: '**Personalidad:** Refinado. Eres el que siempre tiene algo interesante que decir o compartir. No juegas para ganar, juegas para disfrutar la experiencia completa. Tienes gustos únicos, recomiendas juegos que nadie conoce y resultan ser joyazas. Eres generoso de una manera intelectual: compartes conocimiento, estrategias, memes de nicho.\n\n**En el server:** El que organiza eventos, el que sabe todos los trucos del meta, el que ayuda sin que se lo pidan. Classy.\n\n**Debilidad:** A veces eres tan especial que la gente no te entiende al principio.\n\n**Frase:** *"La estrategia es simple, déjenme explicar..."*',
    image_file: 'parmesano.jpg',
    games: ['LoL (support/jungle)', 'DBD (superviviente táctico)', 'Juegos de estrategia'],
    music: ['Lo-fi', 'Indie', 'K-Pop'],
  },
  lemon: {
    name: '🍋 Lemon Pepper',
    emoji: '🍋',
    color: 0xF5E642,
    description: '**Personalidad:** Fresco y equilibrado. Eres la persona más tranquila del servidor, pero con un toque de personalidad que te hace memorable. No te enojas fácil, no dramas, no buscas problemas. Tu vibra relajada es un alivio en medio del caos gamer. La gente te busca cuando necesita alguien cuerdo con quien hablar.\n\n**En el server:** El mediador. El que calma al Buffalo cuando está en tilt. El que le da contexto a la situación cuando todo arde. Eres el balance del grupo.\n\n**Debilidad:** A veces eres tan tranquilo que pareces desinteresado.\n\n**Frase:** *"Relax, es solo un juego... bueno, perdemos pero relax."*',
    image_file: 'lemon.jpg',
    games: ['Fall Guys', 'Repo (riendo de los sustos)', 'Casual gaming'],
    music: ['Lo-fi', 'Indie', 'Pop tranquilo'],
  },
  ranch: {
    name: '🥛 Aderezo Ranch',
    emoji: '🥛',
    color: 0xF5F5DC,
    description: '**Personalidad:** Eres el elemento que hace que todo funcione. Sin tú saberlo, eres la razón por la que el grupo se lleva bien. Amigable, accesible, sin pretensiones. No eres el protagonista pero sin ti la dinámica cambia. Eres el que recuerda los cumpleaños, el que pregunta "¿están bien?" cuando alguien desaparece, el que pega el grupo.\n\n**En el server:** El que da bienvenida a los nuevos, el que modera sin ser mod oficial, el que comparte memes en el momento exacto. El pegamento social.\n\n**Debilidad:** A veces te pasan por alto porque no haces escándalo.\n\n**Frase:** *"Todo bien, ¿necesitan algo?"*',
    image_file: 'ranch.jpg',
    games: ['Repo (el que ayuda a todos)', 'Fall Guys', 'Cualquier cooperativo'],
    music: ['K-Pop', 'Pop', 'Cumbias (guilty pleasure)'],
  },
  picante: {
    name: '🌶️ Aderezo Picante',
    emoji: '🌶️',
    color: 0xFF1A00,
    description: '**Personalidad:** Eres puro fuego. Sin el dulce del BBQ ni la complejidad del Mango Habanero, tú eres directo, sin filtros, sin rodeos. Cuando algo te molesta, TODOS se enteran. Eres el drama del servidor pero de forma entretenida. La gente te ama y te teme por igual. Eres el generador de contenido involuntario del grupo.\n\n**En el server:** Los clips más épicos de toxicidad son tuyos, pero también las mejores frases y momentos espontáneos. Nunca hay un momento aburrido contigo cerca.\n\n**Debilidad:** Tu reputación te precede y a veces la gente te evita sin razón.\n\n**Frase:** *"¿Qué me ven? ¿No saben jugar o qué?"*',
    image_file: 'picante.jpg',
    games: ['LoL (flame mode activado)', 'Fortnite (rage quit expert)', 'DBD (el asesino más intenso)'],
    music: ['Metal', 'Reggaetón agresivo', 'Nada si está en tilt'],
  },
  verdura: {
    name: '🥕 Las Verduras',
    emoji: '🥕',
    color: 0x4CAF50,
    description: '**Personalidad:** Tranquilo. Muy tranquilo. Quizás demasiado. Eres el apio y la zanahoria del plato: nadie te pide primero pero siempre estás ahí. No juegas mucho, no hablas mucho, pero cuando lo haces sorprendes a todos. Eres el misterioso del servidor. La gente que te conoce de verdad sabe que eres el más chido del grupo, solo que necesitas tiempo para abrirte.\n\n**En el server:** El lurker oficial. Lees todo pero no escribes. Apareces en momentos clave con un comentario que rompe el internet del grupo. Eres el personaje de fondo que resulta ser el más interesante.\n\n**Debilidad:** A veces pareces fantasma y nadie sabe si sigues vivo.\n\n**Frase:** *"..."  (pero en el chat)*',
    image_file: 'verdura.jpg',
    games: ['Ninguno en particular o casuales', 'Quizás Fall Guys de vez en cuando'],
    music: ['Cumbias', 'Rancheras', 'Lo que sea, no tiene preferencia fuerte'],
  },
};

// ─────────────────────────────────────────────
//  ESTADO EN MEMORIA (para sesiones activas)
// ─────────────────────────────────────────────
// Map<userId, { currentQ: number, scores: {}, answers: [] }>
const activeSessions = new Map();

// ─────────────────────────────────────────────
//  HELPERS
// ─────────────────────────────────────────────
function calculateResult(scores) {
  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}

function buildQuestionEmbed(questionIndex, guildName) {
  const q = QUESTIONS[questionIndex];
  const progress = '▓'.repeat(questionIndex + 1) + '░'.repeat(QUESTIONS.length - questionIndex - 1);

  return new EmbedBuilder()
    .setColor(0x9B59B6)
    .setAuthor({ name: `🍗 Bonelee Bot | ${guildName}` })
    .setTitle(`${q.category}`)
    .setDescription(`**${q.text}**`)
    .setFooter({ text: `Pregunta ${questionIndex + 1} de ${QUESTIONS.length}  │  ${progress}` });
}

function buildOptionsRow(questionIndex) {
  const q = QUESTIONS[questionIndex];
  const rows = [];
  const chunks = [];

  // Divide opciones en grupos de max 5 (límite de Discord)
  for (let i = 0; i < q.options.length; i += 5) {
    chunks.push(q.options.slice(i, i + 5));
  }

  for (const chunk of chunks) {
    const row = new ActionRowBuilder().addComponents(
      chunk.map(opt =>
        new ButtonBuilder()
          .setCustomId(`answer_${questionIndex}_${opt.value}`)
          .setLabel(opt.label.slice(0, 80))
          .setStyle(ButtonStyle.Secondary)
      )
    );
    rows.push(row);
  }
  return rows;
}

async function sendResult(interaction, userId, result) {
  const profile = ROLE_PROFILES[result];
  const session = activeSessions.get(userId);

  const embed = new EmbedBuilder()
    .setColor(profile.color)
    .setTitle(`¡Tu rol es: ${profile.name}!`)
    .setDescription(profile.description)
    .addFields(
      { name: '🎮 Juegos que van contigo', value: profile.games.join('\n'), inline: true },
      { name: '🎵 Tu vibra musical', value: profile.music.join('\n'), inline: true },
    )
    .setImage(`attachment://${profile.image_file}`)
    .setFooter({ text: 'Bienvenido al servidor 🍗 ¡Ya eres parte del plato!' });

  const welcomeBtn = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId(`accept_role_${result}_${userId}`)
      .setLabel('✅ Aceptar mi rol y entrar al server')
      .setStyle(ButtonStyle.Success),
    new ButtonBuilder()
      .setCustomId(`retry_quiz_${userId}`)
      .setLabel('🔄 Repetir el test')
      .setStyle(ButtonStyle.Secondary)
  );

  const { AttachmentBuilder } = require('discord.js');
  const fs = require('fs');
  const imgPath = `${__dirname}/${profile.image_file}`;

  let attachment;
  if (fs.existsSync(imgPath)) {
    attachment = new AttachmentBuilder(imgPath, { name: profile.image_file });
  }

  await interaction.editReply({
    embeds: [embed],
    components: [welcomeBtn],
    files: attachment ? [attachment] : [],
  });

  activeSessions.delete(userId);
}

// ─────────────────────────────────────────────
//  EVENTOS DEL BOT
// ─────────────────────────────────────────────

// Nuevo miembro → iniciar quiz
client.on(Events.GuildMemberAdd, async (member) => {
  // Buscar canal de bienvenida
  const channel = member.guild.channels.cache.find(
    ch => ch.name === CONFIG.QUARANTINE_CHANNEL && ch.isTextBased()
  );
  if (!channel) return;

  const { AttachmentBuilder } = require('discord.js');
  const fs = require('fs');
  const bienvenidaPath = `${__dirname}/Bienvenida.jpg`;

  const embed = new EmbedBuilder()
    .setColor(0x9B59B6)
    .setTitle('🍗 ¡Bienvenido al servidor, nuevo Boneless!')
    .setDescription(
      `Hola ${member}! Antes de ver todo el contenido del servidor, debes pasar **el Test Bonelee** 🎮\n\n` +
      `Son **10 preguntas** sobre gaming, música y personalidad.\n` +
      `Al final te asignaremos tu **rol definitivo** en el servidor.\n\n` +
      `*¿Eres un Buffalo enojón, un BBQ dulce, o quizás... una Verdura? 🥕*`
    )
    .setImage('attachment://Bienvenida.jpg')
    .setFooter({ text: 'El test toma menos de 2 minutos.' });

  const startBtn = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId(`start_quiz_${member.id}`)
      .setLabel('🎮 ¡Iniciar el Test Bonelee!')
      .setStyle(ButtonStyle.Primary)
  );

  const files = fs.existsSync(bienvenidaPath)
    ? [new AttachmentBuilder(bienvenidaPath, { name: 'Bienvenida.jpg' })]
    : [];

  await channel.send({
    content: `${member}`,
    embeds: [embed],
    components: [startBtn],
    files,
  });
});

// Interacciones (botones)
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isButton()) return;

  const { customId, user, guild } = interaction;

  // ── START QUIZ ────────────────────────────
  if (customId.startsWith('start_quiz_')) {
    const targetUserId = customId.replace('start_quiz_', '');
    if (user.id !== targetUserId) {
      return interaction.reply({ content: '⚠️ Este test no es para ti.', ephemeral: true });
    }

    await interaction.deferReply({ ephemeral: true });

    activeSessions.set(user.id, { currentQ: 0, scores: {
      buffalo: 0, bbq: 0, mango: 0, parmesano: 0,
      lemon: 0, ranch: 0, picante: 0, verdura: 0
    }, answers: [] });

    const embed = buildQuestionEmbed(0, guild.name);
    const rows = buildOptionsRow(0);

    await interaction.editReply({ embeds: [embed], components: rows });
  }

  // ── ANSWER ────────────────────────────────
  else if (customId.startsWith('answer_')) {
    const parts = customId.split('_');
    const questionIndex = parseInt(parts[1]);
    const answerValue = parts[2];

    const session = activeSessions.get(user.id);
    if (!session) {
      return interaction.reply({
        content: '⚠️ Tu sesión expiró. Pide a un admin que te reenvíe el test.',
        ephemeral: true
      });
    }

    if (session.currentQ !== questionIndex) {
      return interaction.reply({ content: '⚠️ Ya respondiste esa pregunta.', ephemeral: true });
    }

    await interaction.deferUpdate();

    // Sumar puntajes
    const q = QUESTIONS[questionIndex];
    const selectedOpt = q.options.find(o => o.value === answerValue);
    if (selectedOpt?.score) {
      for (const [role, pts] of Object.entries(selectedOpt.score)) {
        session.scores[role] = (session.scores[role] || 0) + pts;
      }
    }
    session.answers.push(answerValue);
    session.currentQ++;

    if (session.currentQ >= QUESTIONS.length) {
      // Test terminado → calcular resultado
      const result = calculateResult(session.scores);
      await sendResult(interaction, user.id, result);
    } else {
      const embed = buildQuestionEmbed(session.currentQ, guild.name);
      const rows = buildOptionsRow(session.currentQ);
      await interaction.editReply({ embeds: [embed], components: rows });
    }
  }

  // ── ACCEPT ROLE ───────────────────────────
  else if (customId.startsWith('accept_role_')) {
    const parts = customId.replace('accept_role_', '').split('_');
    const roleKey = parts[0];
    const targetUserId = parts[1];

    if (user.id !== targetUserId) {
      return interaction.reply({ content: '⚠️ Este botón no es para ti.', ephemeral: true });
    }

    await interaction.deferReply({ ephemeral: true });

    try {
      const member = await guild.members.fetch(user.id);
      const roleName = CONFIG.ROLES[roleKey];
      const role = guild.roles.cache.find(r => r.name === roleName);

      if (role) {
        await member.roles.add(role);
      } else {
        console.warn(`Rol "${roleName}" no encontrado en el servidor. Créalo manualmente.`);
      }

      // Rol verificado base
      const verifiedRole = guild.roles.cache.find(r => r.name === CONFIG.VERIFIED_ROLE_NAME);
      if (verifiedRole) await member.roles.add(verifiedRole);

      await interaction.editReply({
        content: `✅ ¡Rol **${ROLE_PROFILES[roleKey].name}** asignado! Ya tienes acceso al servidor. ¡Bienvenido! 🍗`,
      });
    } catch (err) {
      console.error(err);
      await interaction.editReply({ content: '❌ Hubo un error al asignar el rol. Contacta a un admin.' });
    }
  }

  // ── RETRY QUIZ ────────────────────────────
  else if (customId.startsWith('retry_quiz_')) {
    const targetUserId = customId.replace('retry_quiz_', '');
    if (user.id !== targetUserId) {
      return interaction.reply({ content: '⚠️ Este botón no es para ti.', ephemeral: true });
    }

    await interaction.deferUpdate();

    activeSessions.set(user.id, { currentQ: 0, scores: {
      buffalo: 0, bbq: 0, mango: 0, parmesano: 0,
      lemon: 0, ranch: 0, picante: 0, verdura: 0
    }, answers: [] });

    const embed = buildQuestionEmbed(0, guild.name);
    const rows = buildOptionsRow(0);
    await interaction.editReply({ embeds: [embed], components: rows });
  }
});

// ─────────────────────────────────────────────
//  COMANDO SLASH /test  (para admins o pruebas)
// ─────────────────────────────────────────────
client.on(Events.MessageCreate, async (message) => {
  if (message.content === '!bonelee-test' && !message.author.bot) {
    const member = message.guild?.members.cache.get(message.author.id);
    if (!member?.permissions.has(PermissionsBitField.Flags.Administrator)) return;

    const { AttachmentBuilder } = require('discord.js');
    const fs = require('fs');
    const bienvenidaPath = `${__dirname}/Bienvenida.jpg`;

    const embed = new EmbedBuilder()
      .setColor(0x9B59B6)
      .setTitle('🍗 Test Bonelee – Demo')
      .setDescription('Presiona el botón para iniciar el test de prueba.')
      .setImage('attachment://Bienvenida.jpg');

    const startBtn = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`start_quiz_${message.author.id}`)
        .setLabel('🎮 ¡Iniciar el Test Bonelee!')
        .setStyle(ButtonStyle.Primary)
    );

    const files = fs.existsSync(bienvenidaPath)
      ? [new AttachmentBuilder(bienvenidaPath, { name: 'Bienvenida.jpg' })]
      : [];

    await message.channel.send({ embeds: [embed], components: [startBtn], files });
  }
});

// ─────────────────────────────────────────────
//  READY
// ─────────────────────────────────────────────
client.once(Events.ClientReady, (c) => {
  console.log(`✅ Bonelee Bot activo como ${c.user.tag}`);
  console.log(`📋 Servidores conectados: ${c.guilds.cache.size}`);
});

client.login(process.env.DISCORD_TOKEN);
