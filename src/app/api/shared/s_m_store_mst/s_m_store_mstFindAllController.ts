import { s_m_store_mstFindAllUseCase } from "./s_m_store_mstFindAllUseCase";
import { s_m_store_mstRepository } from "./s_m_store_mstRepository";

const repository = new s_m_store_mstRepository();
const usecase = new s_m_store_mstFindAllUseCase(repository);

export async function s_m_store_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}