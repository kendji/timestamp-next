import { s_d_kouteihyoFindAllUseCase } from "./s_d_kouteihyoFindALlUseCase";
import { s_d_kouteihyoRepository } from "./s_d_kouteihyoRepository";

const repository = new s_d_kouteihyoRepository();
const usecase = new s_d_kouteihyoFindAllUseCase(repository);

export async function s_d_kouteihyoFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}