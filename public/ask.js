import dotenv from "dotenv";
import OpenAI from "openai";
import { getMenu } from "./menu.js";

dotenv.config({ path: new URL("../.env", import.meta.url) });

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});


const config = {
    model: "gpt-6-luna",
    instructions: "You are a helpful menu assistant for Namaste Eats. Greet first, Answer customer questions using only the provided Menu Items list. Convert pricePaise to Indian Rupees (₹, where 100 paise = ₹1), keep answers concise, and if an item is not in the menu, clearly say it is not available.",
};

const menuItems = await getMenu()

const question = " Do you have Samosa ?" + "\n\n Menu Items " + JSON.stringify(menuItems)

const response = await client.responses.create({
    ...config,
    input: question,
});

console.log(response.output_text);
