import { s_m_syo_koutei_group_setRepository } from "./s_m_syo_koutei_group_setRepository";

export class s_m_syo_koutei_group_setFindAllUseCase {
    constructor(private repository: s_m_syo_koutei_group_setRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}