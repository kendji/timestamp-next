import { s_m_seihin_mstRepository } from "./s_m_seihin_mstRepository";
import { s_m_seihin_mstUpdateRequestDto } from "./s_m_seihin_mstUpdateDto";
import { s_m_seihin_mstUpdateUseCase } from "./s_m_seihin_mstUpdateUseCase";

const repository = new s_m_seihin_mstRepository();
const usecase = new s_m_seihin_mstUpdateUseCase(repository);

export async function s_m_seihin_mstUpdateController(req: s_m_seihin_mstUpdateRequestDto) {
    return await usecase.execute(req);
}