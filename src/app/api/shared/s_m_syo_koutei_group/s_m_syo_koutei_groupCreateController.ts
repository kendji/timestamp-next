import { s_m_syo_koutei_groupCreateRequestDto } from "../s_m_syo_koutei_group/s_m_syo_koutei_groupCreateDto";
import { s_m_syo_koutei_groupCreateUsecase } from "../s_m_syo_koutei_group/s_m_syo_koutei_groupCreateUseCase";
import { s_m_syo_koutei_groupRepository } from "../s_m_syo_koutei_group/s_m_syo_koutei_groupRepository";

const repository = new s_m_syo_koutei_groupRepository();
const usecase = new s_m_syo_koutei_groupCreateUsecase(repository);

export async function s_m_syo_koutei_groupCreateController(req: s_m_syo_koutei_groupCreateRequestDto) {
    return await usecase.execute(req);
}