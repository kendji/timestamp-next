import { s_m_kado_dya_mstRepository } from "./s_m_kado_dya_mstRepository";
import { s_m_kado_dya_mstUpdateRequestDto } from "./s_m_kado_dya_mstUpdateDto";
import { s_m_kado_dya_mstUpdateUseCase } from "./s_m_kado_dya_mstUpdateUseCase";

const repository = new s_m_kado_dya_mstRepository();
const usecase = new s_m_kado_dya_mstUpdateUseCase(repository);

export async function s_m_kado_dya_mstUpdateController(req: s_m_kado_dya_mstUpdateRequestDto) {
    return await usecase.execute(req);
}