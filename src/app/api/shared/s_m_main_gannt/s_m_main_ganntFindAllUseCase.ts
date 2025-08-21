import { s_m_main_ganntRepository } from "./s_m_main_ganntRepository";

export class s_m_main_ganntFindAllUseCase {
    constructor(private repository: s_m_main_ganntRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}