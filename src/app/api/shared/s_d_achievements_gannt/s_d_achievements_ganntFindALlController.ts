import { s_d_achievements_ganntFindAllUseCase } from "./s_d_achievements_ganntFindALlUseCase";
import { s_d_achievements_ganntRepository } from "./s_d_achievements_ganntRepository";


const repository = new s_d_achievements_ganntRepository();
const usecase = new s_d_achievements_ganntFindAllUseCase(repository);

export async function achievements_ganntFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}