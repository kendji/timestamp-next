import { s_m_syo_koutei_groupDeleteRequestDto } from "./s_m_syo_koutei_groupDeleteDto";
import { s_m_syo_koutei_groupDeleteUseCase } from "./s_m_syo_koutei_groupDeleteUseCase";
import { s_m_syo_koutei_groupRepository } from "./s_m_syo_koutei_groupRepository";

const repository = new s_m_syo_koutei_groupRepository();
const usecase = new s_m_syo_koutei_groupDeleteUseCase(repository);

export async function s_m_syo_koutei_grouptDeleteController(req: s_m_syo_koutei_groupDeleteRequestDto) {
    return await usecase.execute(req);
}