import { s_m_kado_time_mstFindAllUseCase } from "./s_m_kado_time_mstFindAllUseCase";
import { s_m_kado_time_mstRepository } from "./s_m_kado_time_mstRepository";

const repository = new s_m_kado_time_mstRepository();
const usecase = new s_m_kado_time_mstFindAllUseCase(repository);

export async function s_m_kado_time_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}