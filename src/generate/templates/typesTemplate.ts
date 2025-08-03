import { toPascalCase, toCamelCase } from "../utils/case";

export const typesTemplate = (entity: string): string => {
    const Entity = toPascalCase(entity);         // Contoh: FacilityType
    const entityId = `${toCamelCase(entity)}Id`; // Contoh: facilityTypeId
    const entityName = `${toCamelCase(entity)}Name`; // Contoh: facilityTypeName

    return `
        export type ${Entity} = {
            ${entityId}: string;
            ${entityName}: string;
        };
  `;
};
