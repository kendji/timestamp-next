import { s_m_seihin_mstDeleteRequestDto } from "./s_m_seihin_mstDeleteDto";
import { s_m_seihin_mstDeleteUseCase } from "./s_m_seihin_mstDeleteUseCase";
import { s_m_seihin_mstRepository } from "./s_m_seihin_mstRepository";

const repository = new s_m_seihin_mstRepository();
const usecase = new s_m_seihin_mstDeleteUseCase(repository);

export async function s_m_seihin_msttDeleteController(req: s_m_seihin_mstDeleteRequestDto) {
    return await usecase.execute(req);
}