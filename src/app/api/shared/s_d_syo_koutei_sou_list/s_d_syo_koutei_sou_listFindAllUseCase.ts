import { s_d_syo_koutei_sou_listRepository } from "./s_d_syo_koutei_sou_listRepository";

export class s_d_syo_koutei_sou_listFindAllUseCase {
    constructor(private repository: s_d_syo_koutei_sou_listRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}