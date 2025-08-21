import { s_m_seihin_mstRepository } from "./s_m_seihin_mstRepository";
import { s_m_seihin_mstCreateUseCase } from "./s_m_seihin_mstCreateUseCase";
import { s_m_seihin_mstCreateRequestDto } from "./s_m_seihin_mstCreateDto";

const repository = new s_m_seihin_mstRepository();
const usecase = new s_m_seihin_mstCreateUseCase(repository);

export async function s_m_seihin_mstCreateController(req: s_m_seihin_mstCreateRequestDto) {
    return await usecase.execute(req);
}