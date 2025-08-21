
import { s_m_kado_time_mstCreateRequestDto } from "./s_m_kado_time_mstCreateDto";
import { s_m_kado_time_mstCreateUseCase } from "./s_m_kado_time_mstCreateUseCase";
import { s_m_kado_time_mstRepository } from "./s_m_kado_time_mstRepository";

const repository = new s_m_kado_time_mstRepository();
const usecase = new s_m_kado_time_mstCreateUseCase(repository);

export async function s_m_kado_time_mstCreateCOntroller(req: s_m_kado_time_mstCreateRequestDto) {
    return await usecase.execute(req);
}