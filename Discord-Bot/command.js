import { REST, Routes } from 'discord.js';

const commands = [
  {
    name: 'create',
    description: 'Create a short Url',
  },
];

const rest = new REST({ version: '10' }).setToken('const token = "YOUR_DISCORD_BOT_TOKEN";');


try {
  console.log('Started refreshing application (/) commands.');

  await rest.put(Routes.applicationCommands('1587067411562111098'), { body: commands });

  console.log('Successfully reloaded application (/) commands.');
} catch (error) {
  console.error(error);
}