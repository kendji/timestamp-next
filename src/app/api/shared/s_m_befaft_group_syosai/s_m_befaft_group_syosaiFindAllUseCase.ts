import { s_m_befaft_group_syosaiRepository } from "./s_m_befaft_group_syosaiRepository";

export class s_m_befaft_group_syosaiFindAllUseCase {
    constructor(private repository: s_m_befaft_group_syosaiRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}