import { s_d_role_controllerCreateRequestDto } from "./s_d_role_controllerCreateDto";
import { s_d_role_controllerCreateUseCase } from "./s_d_role_controllerCreateUseCase";
import { s_d_role_controllerRepository } from "./s_d_rolerRepository";

const repository = new s_d_role_controllerRepository();
const usecase = new s_d_role_controllerCreateUseCase(repository);

export async function s_d_role_controllerCreateCOntroller(req: s_d_role_controllerCreateRequestDto) {
    return await usecase.execute(req);
}