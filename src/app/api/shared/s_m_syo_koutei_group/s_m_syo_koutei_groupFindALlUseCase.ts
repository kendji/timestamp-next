import { s_m_syo_koutei_groupRepository } from "./s_m_syo_koutei_groupRepository";

export class s_m_syo_koutei_groupFindAllUseCase {
    constructor(private repository: s_m_syo_koutei_groupRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}