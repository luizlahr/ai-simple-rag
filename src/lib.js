import fs from "fs";
import "dotenv/config";
import path from "path";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { OpenAI } from "openai";

const CHUNK_SIZE = 768; 
const CHUNK_OVERLAP = 80;
const EMBEDDING_MODEL = "text-embedding-3-large";
const EMBEDDING_BATCH_SIZE = 64;
const MAX_RATE_LIMIT_RETRIES = 6;

export function extractFileNameFromUrl(url) {
    const cleanUrl = url.split("?")[0];
    const name = cleanUrl.split("/").pop();
    return `${name}.md`
}

export function saveFile(fileName, content) {
    fs.writeFileSync(`${getContentDirPath()}/${fileName}`, content);
}

export function readFile(fileName) {
    return fs.readFileSync(`${getContentDirPath()}/${fileName}`, "utf8");
}

export function getContentDirPath(){
    const __fileName = new URL(import.meta.url).pathname;
    const __dirName = path.dirname(__fileName);
    return path.join(__dirName, ".content");
}

export async function extractChunks(markdownContents) {
    const recursiveCharacterTextSplitter = new RecursiveCharacterTextSplitter({
        chunkSize: CHUNK_SIZE,
        chunkOverlap: CHUNK_OVERLAP,
    });
    
    const chunks = await recursiveCharacterTextSplitter.splitText(markdownContents);
    return chunks;
}

function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function rateLimitDelayMs(error, attempt) {
    const message = error?.error?.message ?? error?.message ?? "";
    const milliseconds = message.match(/try again in ([\d.]+)\s*ms/i);
    if (milliseconds) return Math.ceil(Number(milliseconds[1])) + 100;

    const seconds = message.match(/try again in ([\d.]+)\s*s/i);
    if (seconds) return Math.ceil(Number(seconds[1]) * 1000) + 100;

    return Math.min(1000 * 2 ** attempt, 15000);
}

async function embedBatch(openai, batch) {
    for (let attempt = 0; attempt <= MAX_RATE_LIMIT_RETRIES; attempt++) {
        try {
            return await openai.embeddings.create({
                model: EMBEDDING_MODEL,
                input: batch,
            });
        } catch (error) {
            const rateLimited = error?.status === 429;
            if (!rateLimited || attempt === MAX_RATE_LIMIT_RETRIES) throw error;

            const waitMs = rateLimitDelayMs(error, attempt);
            console.warn(`Rate limited, retrying in ${waitMs}ms (${attempt + 1}/${MAX_RATE_LIMIT_RETRIES})`);
            await delay(waitMs);
        }
    }
}

export async function createEmbeddings(chunks) {
    const openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        maxRetries: 0,
    });

    const embeddings = [];

    for (let start = 0; start < chunks.length; start += EMBEDDING_BATCH_SIZE) {
        const batch = chunks.slice(start, start + EMBEDDING_BATCH_SIZE);
        const result = await embedBatch(openai, batch);
        const ordered = [...result.data].sort((a, b) => a.index - b.index);

        batch.forEach((chunk, index) => {
            embeddings.push({
                chunk,
                embedding: ordered[index].embedding,
            });
        });
    }

    return embeddings;
}
