import { s_d_kouteihyoRepository } from "./s_d_kouteihyoRepository";

export class s_d_kouteihyoFindAllUseCase {
    constructor(private repository: s_d_kouteihyoRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}