import { s_m_syo_koutei_group_setCreateRequestDto } from "./s_m_syo_koutei_group_setCreateDto";
import { s_m_syo_koutei_group_setCreateUsecase } from "./s_m_syo_koutei_group_setCreateUseCase";
import { s_m_syo_koutei_group_setRepository } from "./s_m_syo_koutei_group_setRepository";

const repository = new s_m_syo_koutei_group_setRepository();
const usecase = new s_m_syo_koutei_group_setCreateUsecase(repository);

export async function s_m_syo_koutei_group_setCreateController(req: s_m_syo_koutei_group_setCreateRequestDto) {
    return await usecase.execute(req);
}