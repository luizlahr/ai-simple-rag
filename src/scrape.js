import "dotenv/config";
import {Firecrawl} from "@mendable/firecrawl-js";
import * as lib from "./lib.js";
import urls from "./urls.json" with { type: "json" };


function getScrapeClient() {
    const firecrawl = new Firecrawl({
        apiKey: process.env.FIRECRAWL_API_KEY,
    });

    return firecrawl;
}

export function scrape() {
    const firecrawl = getScrapeClient();

    urls.forEach(async (url) => {
        const result = await firecrawl.scrape(url, {
            formats: ["markdown"],
        });

        if (result.metadata.statusCode === 200) {
            const fileName = lib.extractFileNameFromUrl(url);
            lib.saveFile(fileName, result.markdown ?? "");
        }
    });
};