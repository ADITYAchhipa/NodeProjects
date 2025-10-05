import { Client, REST, Routes } from 'discord.js';
require('dotenv').config();
const commands = [
  {
    name: 'ping',
    description: 'Replies with Pong!',
  },
];

const rest = new REST({ version: '10' }).setToken(process.env.token); // put token from whatsapp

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