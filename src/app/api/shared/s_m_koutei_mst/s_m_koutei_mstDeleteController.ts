import { s_m_koutei_mstDeleteRequestDto } from "./s_m_koutei_mstDeleteDto";
import { s_m_koutei_mstDeleteUseCase } from "./s_m_koutei_mstDeleteUseCase";
import { s_m_koutei_mstRepository } from "./s_m_koutei_mstRepository";

const repository = new s_m_koutei_mstRepository();
const usecase = new s_m_koutei_mstDeleteUseCase(repository);

export async function s_m_koutei_msttDeleteController(req: s_m_koutei_mstDeleteRequestDto) {
    return await usecase.execute(req);
}