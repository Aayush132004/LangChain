import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
 
import dotenv from "dotenv";
dotenv.config();
const embeddings = new GoogleGenerativeAIEmbeddings({
  model: "text-embedding-004"
});

//to embed a query

// const response = await embeddings.embedQuery("Hello world");
// console.log(response);

//embedding a list of  documents

const doc=["Hello","Ruykendo","Madan Warriors","Aayush"];
const response = await embeddings.embedDocuments(doc);
console.log(response);