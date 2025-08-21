import { s_d_achievements_ganntRepository } from "./s_d_achievements_ganntRepository";

export class s_d_achievements_ganntFindAllUseCase {
    constructor(private repository: s_d_achievements_ganntRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}