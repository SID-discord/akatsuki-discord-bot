require('dotenv').config();
const { Client, GatewayIntentBits, Partials } = require('discord.js');

// Use maximal intents for interactivity
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,         // For slash commands & basic events
    GatewayIntentBits.GuildMessages,  // For classic message commands
    GatewayIntentBits.MessageContent  // To read content of messages
  ],
  partials: [Partials.Channel]
});

client.once('ready', () => {
  console.log('\x1b[31m%s\x1b[0m',       // Red color in terminal
    `Akatsuki is online with shadow cloak!`
  );
  client.user.setActivity('Akatsuki Missions', { type: 'PLAYING' });
});

// Basic ping-pong command for first test
client.on('messageCreate', message => {
  if (message.author.bot) return;
  if (message.content === '!ping') {
    message.reply({ content: 'Pong! ☁️', allowedMentions: { repliedUser: false } });
  }
});

client.login(process.env.TOKEN);
