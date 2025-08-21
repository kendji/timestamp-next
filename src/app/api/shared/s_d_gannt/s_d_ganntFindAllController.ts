// s_d_ganntFindAllController.ts
import { s_d_ganntRepository } from "./s_d_ganntRepository";
import { s_d_ganntFindAllUseCase } from "./s_d_ganntFindAllUseCase";

const repository = new s_d_ganntRepository();
const usecase = new s_d_ganntFindAllUseCase(repository);

export async function s_d_ganntFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}