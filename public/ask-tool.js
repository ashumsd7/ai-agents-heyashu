import dotenv from "dotenv";
import OpenAI from "openai";
import { getMenu } from "./menu.js";

dotenv.config({ path: new URL("../.env", import.meta.url) });

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});


const config = {
    model: "gpt-6-luna",
    instructions: " .",
};


const menuTools = {
    type: "function",
    name: "getMenu",
    description: "Get current menu for Namaste Dev Restaurant.",
    parameters: {
        type: "object",
        required: [],
        properties :{},
        additionalProperties: false,
    },
    strict: true,
}

const question = "who won OneDay Series  India vs Srilanka in Dec 2026 " 
const input = [
    { role: "user", content: question }


]

const firstLLMCall = await client.responses.create({
    ...config,
    input,
    tools: [menuTools],
    // tools: [
    //     {type: "web_search"}
    // ],
    parallel_tool_calls: false
});
console.log("Calling first call " ,firstLLMCall.output_text);


const call = firstLLMCall.output.find((o)=> o.type=== "function_call")


if(!call){

    console.log("first LLM call is w/o tool Success",firstLLMCall.output_text)
}
else{

    console.log("Tool Required: Going for second call")

    const menu= await getMenu()

    input.push(...firstLLMCall.output)

    input.push({
        type:"function_call_output",
        call_id: call.call_id,
        output: JSON.stringify(menu)
    })

    const finalCall = await client.responses.create({
    ...config,
    input,
    
});
console.log("finalCall is ",finalCall.output_text );

}







 