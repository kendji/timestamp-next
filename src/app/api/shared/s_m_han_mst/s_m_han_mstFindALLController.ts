import { s_m_han_mstFindAllUseCase } from "./s_m_han_mstFindALLUseCase";
import { s_m_han_mstRepository } from "./s_m_han_mstRepository";

const repository = new s_m_han_mstRepository();
const usecase = new s_m_han_mstFindAllUseCase(repository);

export async function s_m_han_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}