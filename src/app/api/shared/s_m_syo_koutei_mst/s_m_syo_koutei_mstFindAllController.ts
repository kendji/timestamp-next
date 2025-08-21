import { s_m_syo_koutei_mstFindAllUseCase } from "./s_m_syo_koutei_mstFindAllUseCase";
import { s_m_syo_koutei_mstRepository } from "./s_m_syo_koutei_mstRepository";

const repository = new s_m_syo_koutei_mstRepository();
const usecase = new s_m_syo_koutei_mstFindAllUseCase(repository);

export async function s_m_syo_koutei_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}