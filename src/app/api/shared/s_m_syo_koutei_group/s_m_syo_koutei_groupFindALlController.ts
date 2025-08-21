import { s_m_syo_koutei_groupFindAllUseCase } from "./s_m_syo_koutei_groupFindALlUseCase";
import { s_m_syo_koutei_groupRepository } from "./s_m_syo_koutei_groupRepository";

const repository = new s_m_syo_koutei_groupRepository();
const usecase = new s_m_syo_koutei_groupFindAllUseCase(repository);

export async function s_m_syo_koutei_groupFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}