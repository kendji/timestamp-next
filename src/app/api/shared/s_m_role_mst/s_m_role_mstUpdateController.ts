import { s_m_role_mstRepository } from "./s_m_role_mstRepository";
import { s_m_role_mstUpdateRequestDto } from "./s_m_role_mstUpdateDto";
import { s_m_role_mstUpdateUseCase } from "./s_m_role_mstUpdateUseCase";

const repository = new s_m_role_mstRepository();
const usecase = new s_m_role_mstUpdateUseCase(repository);

export async function s_m_role_mstUpdateController(req: s_m_role_mstUpdateRequestDto) {
    return await usecase.execute(req);
}