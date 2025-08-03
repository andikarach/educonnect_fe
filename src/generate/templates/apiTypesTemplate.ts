// app/generate/templates/apiTypesTemplate.ts

export const apiTypesTemplate = (entities: string[]) => {
    const typeDefs = entities
        .map((entity) => {
            const typeName = `Api${entity
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join("")}`;

            return `
                export type ${typeName} = {
                    id: string;
                    name: string;
                };`;
        })
        .join("\n\n");

    return `
            // AUTO-GENERATED: Do not edit manually
            // This file is generated from entities.json
            ${typeDefs}
    `;
};
