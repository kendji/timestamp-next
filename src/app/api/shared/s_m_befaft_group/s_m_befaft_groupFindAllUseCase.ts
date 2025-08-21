import { s_m_befaft_groupRepository } from "./s_m_befaft_groupRepository";

export class s_m_befaft_groupFindAllUseCase {
    constructor(private repository: s_m_befaft_groupRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}