import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
//configuring dotenv to access environment variables
import dotenv from "dotenv";
dotenv.config();


async  function main(){
let model=new ChatGoogleGenerativeAI({
    model:"gemini-2.5-flash",  
});
const response=await model.invoke("How are you");
console.log(response.content);
}
main();