import fs from "fs";
import path from "path";
import { toCamelCase } from "./utils/case";
import { EntityConfig } from "./types";
import entitiesJson from './entities.json' assert { type: "json" };
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const entities = entitiesJson as EntityConfig[];

entities.forEach(({ entity }) => {
    const camelEntity = toCamelCase(entity);

    const dashboardPath = path.join(__dirname, `../app/(dashboard)/${entity}`);
    const typePath = path.join(__dirname, `../types/${camelEntity}.ts`);
    const mapperPath = path.join(__dirname, `../mappers/${camelEntity}Mapper.ts`);

    // Hapus folder dashboard page
    if (fs.existsSync(dashboardPath)) {
        fs.rmSync(dashboardPath, { recursive: true, force: true });
        console.log(`🗑️ Deleted: ${dashboardPath}`);
    }

    // Hapus file types/<entity>.ts
    if (fs.existsSync(typePath)) {
        fs.unlinkSync(typePath);
        console.log(`🗑️ Deleted: ${typePath}`);
    }

    // Hapus file mappers/<entity>Mapper.ts
    if (fs.existsSync(mapperPath)) {
        fs.unlinkSync(mapperPath);
        console.log(`🗑️ Deleted: ${mapperPath}`);
    }
});

// Hapus file apiTypes.ts
const apiTypesPath = path.join(__dirname, "../types/apiTypes.ts");
if (fs.existsSync(apiTypesPath)) {
    fs.unlinkSync(apiTypesPath);
    console.log(`🗑️ Deleted: ${apiTypesPath}`);
}

console.log("✅ Cleaned all generated files.");
