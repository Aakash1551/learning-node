import { Client, Events, GatewayIntentBits } from 'discord.js';
const client = new Client({ intents: 
    [GatewayIntentBits.Guilds ,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
] });

client.on('messageCreate' , (message) =>{
    if(message.author.bot) return;
    if(message.content.startsWith('create')) {
        const url = message.content.split('create ')[1]
        return message.reply({
            content:"Generating short for " + url,
        })
    }
    message.reply({
        content:'Hi From Bot'
    })
    
});

client.login('const token = "YOUR_DISCORD_BOT_TOKEN";')

client.on('interactionCreate', (interaction)=>{
    console.log(interaction);
    interaction.reply('Pong!!')
})