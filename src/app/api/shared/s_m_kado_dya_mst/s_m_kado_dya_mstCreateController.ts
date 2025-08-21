import { s_m_kado_dya_mstCreateRequestDto } from "./s_m_kado_dya_mstCreateDto";
import { s_m_kado_dya_mstCreateUseCase } from "./s_m_kado_dya_mstCreateUseCase";
import { s_m_kado_dya_mstRepository } from "./s_m_kado_dya_mstRepository";

const repository = new s_m_kado_dya_mstRepository();
const usecase = new s_m_kado_dya_mstCreateUseCase(repository);

export async function s_m_kado_dya_mstCreateCOntroller(req: s_m_kado_dya_mstCreateRequestDto) {
    return await usecase.execute(req);
}