import { s_m_role_settingRepository } from "./s_m_role_settingRepository";

export class s_m_role_settingFindAllUseCase {
    constructor(private repository: s_m_role_settingRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}