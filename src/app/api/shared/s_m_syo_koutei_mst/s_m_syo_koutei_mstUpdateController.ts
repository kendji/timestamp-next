import { s_m_syo_koutei_mstRepository } from "./s_m_syo_koutei_mstRepository";
import { s_m_syo_koutei_mstUpdateRequestDto } from "./s_m_syo_koutei_mstUpdateDto";
import { s_m_syo_koutei_mstUpdateUseCase } from "./s_m_syo_koutei_mstUpdateUseCase";

const repository = new s_m_syo_koutei_mstRepository();
const usecase = new s_m_syo_koutei_mstUpdateUseCase(repository);

export async function s_m_syo_koutei_mstUpdateController(req: s_m_syo_koutei_mstUpdateRequestDto) {
    return await usecase.execute(req);
}