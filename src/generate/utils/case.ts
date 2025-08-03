export const toPascalCase = (str: string): string =>
    str.replace(/(^\w|-\w)/g, (match) => match.replace('-', '').toUpperCase());

export const toCamelCase = (str: string): string => {
    return str
        .replace(/[-_](.)/g, (_, group1) => group1.toUpperCase())
        .replace(/^(.)/, (_, group1) => group1.toLowerCase());
};