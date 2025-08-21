import { s_m_syo_koutei_mstRepository } from "./s_m_syo_koutei_mstRepository";

export class s_m_syo_koutei_mstFindAllUseCase {
    constructor(private repository: s_m_syo_koutei_mstRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}