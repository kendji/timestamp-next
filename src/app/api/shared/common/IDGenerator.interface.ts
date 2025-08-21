export interface IdGeneratorInterface {
    generateId(tableName: string): number | string;
    getCurrentId(tableName: string): number | string;
    setId(tableName: string, id: number | string): void;
}