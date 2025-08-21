import { s_m_role_mstRepository } from "./s_m_role_mstRepository";
import { s_m_role_mstCreateUseCase } from "./s_m_role_mstCreateUseCase";
import { s_m_role_mstCreateRequestDto } from "./s_m_role_mstCreateDto";

const repository = new s_m_role_mstRepository();
const usecase = new s_m_role_mstCreateUseCase(repository);

export async function s_m_role_mstCreateCOntroller(req: s_m_role_mstCreateRequestDto) {
    return await usecase.execute(req);
}