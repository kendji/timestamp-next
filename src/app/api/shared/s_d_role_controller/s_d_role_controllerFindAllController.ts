import { s_d_role_controllerFindAllUseCase } from "./s_d_role_controllerFindAllUseCase";
import { s_d_role_controllerRepository } from "./s_d_rolerRepository";

const repository = new s_d_role_controllerRepository();
const usecase = new s_d_role_controllerFindAllUseCase(repository);

export async function s_d_role_controllerFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}