
import { Client } from 'meowsab';
import { group, access } from './system/control.js';
import UltraDB from './system/UltraDB.js';
import sub from './sub.js';

/* =========== Client ========== */
const client = new Client({
  // رقم البوت: أرقام فقط بدون علامات مخفية
  phoneNumber: '201229982764',

  prefix: ['.', '/', '!'],
  fromMe: false,

  owners: [
    {
      name: 'ALH',
      lid: '201556853817@lid',
      jid: '201556853817@s.whatsapp.net'
    },
    {
      name: 'ALHWARY',
      lid: '201229982764@lid',
      jid: '201229982764@s.whatsapp.net'
    },
    {
      name: 'Sukuna',
      jid: '201556853817@s.whatsapp.net',
      lid: '201556853817@lid'
    },
    {
      name: 'عمورتي',
      jid: '201211883781@s.whatsapp.net',
      lid: '201211883781@lid'
    }
  ],

  settings: {
    noWelcome: false
  },

  commandsPath: './plugins'
});

/* =========== Events ========== */
client.onGroupEvent(group);
client.onCommandAccess(access);

/* =========== Database ========== */
if (!global.db) {
  global.db = new UltraDB();
}

/* =========== Config ========== */
const { config } = client;

config.info = {
  nameBot: '𝑨𝑳𝑯𝑾𝑨𝑹𝒀',
  nameChannel: '𝑨𝑳𝑯𝑾𝑨𝑹𝒀',
  idChannel: '201556853817@newsletter',

  urls: {
    repo: '201556853817',
    api: 'https://emam-api.web.id',
    channel: 'https://whatsapp.com/channel/0029VaQim2bAu3aPsRVaDq3v'
  },

  copyright: {
    pack: '𝑨𝑳𝑯𝑾𝑨𝑹𝒀',
    author: '𝑨𝑳𝑯𝑾𝑨𝑹𝒀'
  },

  images: ['', '', '']
};

/* =========== Error Handling ========== */
process.on('uncaughtException', (error) => {
  console.error('[UNCAUGHT EXCEPTION]', error);
});

process.on('unhandledRejection', (error) => {
  console.error('[UNHANDLED REJECTION]', error);
});

/* =========== Start ========== */
async function main() {
  try {
    console.log('[ALHWARY] Starting client...');

    await client.start();

    console.log('[ALHWARY] Client start completed.');

    if (client.commandSystem) {
      await sub(client);
      console.log('[ALHWARY] Sub system loaded.');
    } else {
      console.warn('[ALHWARY] Command system is not ready.');
    }

  } catch (error) {
    console.error('[ALHWARY] Startup failed:', error);
    process.exitCode = 1;
  }
}

main();

/*
=========== Memory Monitor ==========

setInterval(() => {
  const used = process.memoryUsage().rss / 1024 / 1024;

  if (used > 800) {
    console.log(
      `Bot memory usage high (${used.toFixed(1)}MB)`
    );
    process.exit(1);
  }
}, 300_000);

*/
