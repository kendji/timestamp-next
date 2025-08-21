import { s_s_kihon_settingRepository } from "./s_s_kihon_settingRepository";

export class s_s_kihon_settingFindAllUseCase {
    constructor(private repository: s_s_kihon_settingRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}