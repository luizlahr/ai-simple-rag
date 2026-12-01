import urls from "./urls.json" with { type: "json" };
import * as lib from "./lib.js";
import {insertEmbeddings, searchEmbeddings} from "./db.js";

export async function vectorizeContent() {
    for (const url of urls) {
        const fileName = lib.extractFileNaxmeFromUrl(url);
        const markdownContents = lib.readFile(fileName);
        const chunks = await lib.extractChunks(markdownContents);
        const embeddings = await lib.createEmbeddings(chunks);

        embeddings.forEach(async item => {
            await insertEmbeddings(item.chunk, url, item.embedding);
        });
    }
}

export async function main() {
    const title = "Arquitetura de Software com AI";

    const embeddings = await lib.createEmbeddings([title]);
    const results = await searchEmbeddings(embeddings[0].embedding);
    console.log(results.rows.map(result => ({
        url: result.url,
        similarity_score: result.similarity_score
    })));
}

main();