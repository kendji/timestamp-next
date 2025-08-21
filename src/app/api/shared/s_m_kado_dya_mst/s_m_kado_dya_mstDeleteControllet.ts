import { s_m_kado_dya_mstDeleteRequestDto } from "./s_m_kado_dya_mstDeleteDto";
import { s_m_kado_dya_mstDeleteUseCase } from "./s_m_kado_dya_mstDeleteUseCase";
import { s_m_kado_dya_mstRepository } from "./s_m_kado_dya_mstRepository";

const repository = new s_m_kado_dya_mstRepository();
const usecase = new s_m_kado_dya_mstDeleteUseCase(repository);

export async function s_m_kado_dya_msttDeleteController(req: s_m_kado_dya_mstDeleteRequestDto) {
    return await usecase.execute(req);
}