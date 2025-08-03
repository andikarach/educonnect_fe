import { toPascalCase, toCamelCase } from "../utils/case";

export const mapperTemplate = (entity: string): string => {
    const Entity = toPascalCase(entity);         // Contoh: FacilityType
    const entityId = `${toCamelCase(entity)}Id`; // Contoh: facilityTypeId
    const entityName = `${toCamelCase(entity)}Name`; // Contoh: facilityTypeName

    return `
        import { Api${Entity} } from "@/types/apiTypes";
        import { ${Entity} } from "@/types/${Entity}";

        export const mapApiTo${Entity} = (data: Api${Entity}): ${Entity} => ({
            ${entityId}: data.id,
            ${entityName}: data.name,
        });
  `;
};
