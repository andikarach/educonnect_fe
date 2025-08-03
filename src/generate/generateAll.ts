import fs from 'fs';
import path from 'path';
import { listTemplate } from './templates/listTemplate';
import { createTemplateModal } from './templates/createTemplateModal';
import { createTemplatePage } from './templates/createTemplatePage';
import { updateTemplatePage } from './templates/updateTemplatePage';
import { apiTypesTemplate } from './templates/apiTypesTemplate';
import { mapperTemplate } from './templates/mapperTemplate';
import { typesTemplate } from './templates/typesTemplate';
import { toPascalCase } from './utils/case';
import { EntityConfig } from './types';

import entitiesJson from './entities.json' assert { type: "json" };

import { fileURLToPath } from 'url';
import { dirname } from 'path';


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const entities = entitiesJson as EntityConfig[];

entities.forEach(({ entity, type_form = "modal" }) => {
    const Entity = toPascalCase(entity);
    const formType = type_form === 'modal' ? 'modal' : 'page';

    const listPage = listTemplate({
        entity,
        apiPath: entity,
        type_form,
    });
    const typeContent = typesTemplate(entity);
    const mapperContent = mapperTemplate(entity);

    // Common folders
    const baseDir = path.join(__dirname, `../app/(dashboard)/${entity}`);
    const typesDir = path.join(__dirname, `../types`);
    const mappersDir = path.join(__dirname, `../mappers`);

    if (!fs.existsSync(baseDir)) fs.mkdirSync(baseDir, { recursive: true });
    if (!fs.existsSync(typesDir)) fs.mkdirSync(typesDir, { recursive: true });
    if (!fs.existsSync(mappersDir)) fs.mkdirSync(mappersDir, { recursive: true });

    fs.writeFileSync(`${baseDir}/page.tsx`, listPage);
    fs.writeFileSync(`${typesDir}/${Entity}.ts`, typeContent);
    fs.writeFileSync(`${mappersDir}/${Entity}Mapper.ts`, mapperContent);

    // 🔁 Generate Form
    if (formType === 'modal') {
        const modalPath = path.join(baseDir, 'form');
        if (!fs.existsSync(modalPath)) fs.mkdirSync(modalPath, { recursive: true });

        const modalForm = createTemplateModal({ entity });
        fs.writeFileSync(`${modalPath}/page.tsx`, modalForm);

    } else {
        const createPath = path.join(baseDir, 'create');
        const updatePath = path.join(baseDir, 'update/[id]');

        if (!fs.existsSync(createPath)) fs.mkdirSync(createPath, { recursive: true });
        if (!fs.existsSync(updatePath)) fs.mkdirSync(updatePath, { recursive: true });

        const createForm = createTemplatePage({ entity });
        const updateForm = updateTemplatePage({ entity });

        fs.writeFileSync(`${createPath}/page.tsx`, createForm);
        fs.writeFileSync(`${updatePath}/page.tsx`, updateForm);
    }

    console.log(`✅ Generated for "${entity}" using form type: "${formType}"`);

    // Generate Combined API Types File
    const apiTypesPath = path.join(__dirname, '../types/apiTypes.ts');
    const apiTypesContent = apiTypesTemplate(entities.map(e => e.entity));
    fs.writeFileSync(apiTypesPath, apiTypesContent);
    console.log('✅ Generated api.ts with all API types');
});
