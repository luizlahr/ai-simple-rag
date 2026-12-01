import {createClient} from "@libsql/client";

export function createDBClient() {
    return createClient({
        url: process.env.LIBSQL_URL,
        authToken: process.env.LIBSQL_AUTH_TOKEN,
    });
}


export async function insertEmbeddings(content, url, embeddings) {
    const turso = createDBClient();
    await turso.execute(
        "INSERT INTO content (content, url, embedding) VALUES (?, ?, ?)",
        [content, url, JSON.stringify(embeddings)]
    );
    turso.close();
}

export async function searchEmbeddings(embedding) {
    const turso = createDBClient();

    const query = `SELECT
            ids,
            url,
            similarity_score
        FROM (
            SELECT
                c.url,
                (1 - vector_distance_cos(
                    vector32(c.embedding),
                    vector32(?)
                )) AS similarity_score,
                GROUP_CONCAT(c.id, ',') AS ids
            FROM content c
            GROUP BY c.url
        )
        WHERE similarity_score > 0.4
        ORDER BY similarity_score DESC
        LIMIT 2`;

    const result = await turso.execute(query, [
        JSON.stringify(embedding),
    ]);


    turso.close();
    return result;
}