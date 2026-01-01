import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
 
import dotenv from "dotenv";
dotenv.config();
const embeddings = new GoogleGenerativeAIEmbeddings({
  model: "text-embedding-004"
});

//docs to embed
const documents = [
  "Ryukendo is a Japanese tokusatsu show where a magical sword transforms the hero into an armored warrior to fight monsters.",
  "Power Rangers is a superhero television series where teenagers morph into color-coded fighters to protect Earth from evil forces.",
  "Cricket is a popular sport played between two teams where players score runs by hitting a ball with a bat.",
  "Shinchan is a Japanese animated series about a mischievous five-year-old boy whose behavior often annoys adults but entertains viewers.",
  "Doraemon is a robotic cat from the future who helps a young boy using futuristic gadgets from his pocket."
];
const docEmbed= await embeddings.embedDocuments(documents);

const query="Magical sword is amazing in some good show";
const queryEmbed= await embeddings.embedQuery(query);

//performing cosine similarity
function dotProduct(a, b) {
  return a.reduce((sum, val, i) => sum + val * b[i], 0);
}

function magnitude(vec) {
  return Math.sqrt(dotProduct(vec, vec));
}

function cosineSimilarity(vecA, vecB) {
  return dotProduct(vecA, vecB) / (magnitude(vecA) * magnitude(vecB));
}

//calculating similarity scores by semantic search and storing score along with document index
const scores = docEmbed.map((docVec, idx) => ({
  docIndex: idx,
  score: cosineSimilarity(queryEmbed, docVec),
}));

// console.log(scores);

//cal maximum score doc by sorting score on basis of score and getting index of highest score
scores.sort((a, b) => b.score - a.score);//descending order
const topDocIndex = scores[0].docIndex;
console.log("Most relevant document:", documents[topDocIndex]);

