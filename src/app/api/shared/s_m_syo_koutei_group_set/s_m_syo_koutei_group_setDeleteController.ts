import { s_m_syo_koutei_group_setDeleteRequestDto } from "./s_m_syo_koutei_group_setDeleteDto";
import { s_m_syo_koutei_group_setDeleteUseCase } from "./s_m_syo_koutei_group_setDeleteUseCase";
import { s_m_syo_koutei_group_setRepository } from "./s_m_syo_koutei_group_setRepository";

const repository = new s_m_syo_koutei_group_setRepository();
const usecase = new s_m_syo_koutei_group_setDeleteUseCase(repository);

export async function s_m_syo_koutei_group_settDeleteController(req: s_m_syo_koutei_group_setDeleteRequestDto) {
    return await usecase.execute(req);
}