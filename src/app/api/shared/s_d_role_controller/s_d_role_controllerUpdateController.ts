import { s_d_role_controllerUpdateRequestDto } from "./s_d_role_controllerUpdateDto";
import { s_d_role_controllerUpdateUseCase } from "./s_d_role_controllerUpdateUseCase";
import { s_d_role_controllerRepository } from "./s_d_rolerRepository";

const repository = new s_d_role_controllerRepository();
const usecase = new s_d_role_controllerUpdateUseCase(repository);

export async function s_d_role_controllerUpdateController(req: s_d_role_controllerUpdateRequestDto) {
    return await usecase.execute(req);
}