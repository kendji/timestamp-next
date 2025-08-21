import { s_m_role_mstFindAllUseCase } from "./s_m_role_mstFindAllUseCase";
import { s_m_role_mstRepository } from "./s_m_role_mstRepository";

const repository = new s_m_role_mstRepository();
const usecase = new s_m_role_mstFindAllUseCase(repository);

export async function s_m_role_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}