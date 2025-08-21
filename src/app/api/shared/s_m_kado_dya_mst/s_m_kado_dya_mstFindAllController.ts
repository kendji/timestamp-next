import { s_m_kado_dya_mstFindAllUseCase } from "./s_m_kado_dya_mstFindAllUseCase";
import { s_m_kado_dya_mstRepository } from "./s_m_kado_dya_mstRepository";

const repository = new s_m_kado_dya_mstRepository();
const usecase = new s_m_kado_dya_mstFindAllUseCase(repository);

export async function s_m_kado_dya_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}