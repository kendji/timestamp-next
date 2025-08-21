import { s_m_syo_koutei_group_setRepository } from "./s_m_syo_koutei_group_setRepository";
import { s_m_syo_koutei_group_setUpdateRequestDto } from "./s_m_syo_koutei_group_setUpdateDto";
import { s_m_syo_koutei_group_setUpdateUseCase } from "./s_m_syo_koutei_group_setUpdateUseCase";

const repository = new s_m_syo_koutei_group_setRepository();
const usecase = new s_m_syo_koutei_group_setUpdateUseCase(repository);

export async function s_m_syo_koutei_group_setUpdateController(req: s_m_syo_koutei_group_setUpdateRequestDto) {
    return await usecase.execute(req);
}