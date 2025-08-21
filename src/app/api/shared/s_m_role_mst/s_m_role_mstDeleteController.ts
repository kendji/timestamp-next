import { s_m_role_mstDeleteRequestDto } from "./s_m_role_mstDeleteDto";
import { s_m_role_mstDeleteUseCase } from "./s_m_role_mstDeleteUseCase";
import { s_m_role_mstRepository } from "./s_m_role_mstRepository";

const repository = new s_m_role_mstRepository();
const usecase = new s_m_role_mstDeleteUseCase(repository);

export async function s_m_role_msttDeleteController(req: s_m_role_mstDeleteRequestDto) {
    return await usecase.execute(req);
}