import { s_d_role_controllerDeleteRequestDto } from "./s_d_role_controllerDeleteDto";
import { s_d_role_controllerDeleteUseCase } from "./s_d_role_controllerDeleteUseCase";
import { s_d_role_controllerRepository } from "./s_d_rolerRepository";

const repository = new s_d_role_controllerRepository();
const usecase = new s_d_role_controllerDeleteUseCase(repository);

export async function s_d_role_controllertDeleteController(req: s_d_role_controllerDeleteRequestDto) {
    return await usecase.execute(req);
}