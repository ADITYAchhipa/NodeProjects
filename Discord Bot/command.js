import { Client, REST, Routes } from 'discord.js';

const commands = [
  {
    name: 'ping',
    description: 'Replies with Pong!',
  },
];

const rest = new REST({ version: '10' }).setToken('MTM4OTMzMDU5NDc1MTg0MDI5Ng.GFYp79.H6eMRbJs3lsCIUkOOZU8xB2ZZFxW0bNM8ru_wI');

try {
  console.log('Started refreshing application (/) commands.');

  await rest.put(Routes.applicationCommands(1389330594751840296), { body: commands });

  console.log('Successfully reloaded application (/) commands.');
} catch (error) {
  console.error(error);
}

Client.on("interactionCreate",(interaction)=>{
    console.log(interection);
    interection.reply("pong!")
})