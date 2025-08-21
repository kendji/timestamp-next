import { s_m_seihin_mstFindAllUseCase } from "./s_m_seihin_mstFindAllUseCase";
import { s_m_seihin_mstRepository } from "./s_m_seihin_mstRepository";

const repository = new s_m_seihin_mstRepository();
const usecase = new s_m_seihin_mstFindAllUseCase(repository);

export async function s_m_seihin_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}