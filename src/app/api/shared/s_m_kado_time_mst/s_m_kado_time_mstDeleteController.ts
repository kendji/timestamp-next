import { s_m_kado_time_mstDeleteRequestDto } from "./s_m_kado_time_mstDeleteDto";
import { s_m_kado_time_mstDeleteUseCase } from "./s_m_kado_time_mstDeleteUseCase";
import { s_m_kado_time_mstRepository } from "./s_m_kado_time_mstRepository";

const repository = new s_m_kado_time_mstRepository();
const usecase = new s_m_kado_time_mstDeleteUseCase(repository);

export async function s_m_kado_time_msttDeleteController(req: s_m_kado_time_mstDeleteRequestDto) {
    return await usecase.execute(req);
}