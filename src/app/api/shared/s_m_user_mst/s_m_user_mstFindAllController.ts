import { s_m_user_mstFindAllUseCase } from "./s_m_user_mstFindAllUseCase";
import { s_m_user_mstRepository } from "./s_m_user_mstRepository";

const repository = new s_m_user_mstRepository();
const usecase = new s_m_user_mstFindAllUseCase(repository);

export async function s_m_user_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}