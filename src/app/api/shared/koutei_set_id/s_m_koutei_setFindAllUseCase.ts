import { s_m_koutei_setRepository } from "./s_m_koutei_setRepository";

export class ss_m_koutei_setFindAllUseCase {
    constructor(private repository: s_m_koutei_setRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}