import { s_d_role_controllerRepository } from "./s_d_rolerRepository";

export class s_d_role_controllerFindAllUseCase {
    constructor(private repository: s_d_role_controllerRepository) { }

    async execute(includeDeleted: boolean = false): Promise<any[] | null> {
        console.log("`findAll usecase.execute()` が呼ばれました");

        const result = await this.repository.findAll(includeDeleted);

        if (result.status === "error") {
            return null;
        }

        return result.data || [];
    }
}