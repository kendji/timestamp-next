import { s_m_syo_koutei_groupRepository } from "./s_m_syo_koutei_groupRepository";
import { s_m_syo_koutei_groupUpdateRequestDto } from "./s_m_syo_koutei_groupUpdateDto";
import { s_m_syo_koutei_groupUpdateUseCase } from "./s_m_syo_koutei_groupUpdateUseCase";

const repository = new s_m_syo_koutei_groupRepository();
const usecase = new s_m_syo_koutei_groupUpdateUseCase(repository);

export async function s_m_syo_koutei_groupUpdateController(req: s_m_syo_koutei_groupUpdateRequestDto) {
    return await usecase.execute(req);
}
