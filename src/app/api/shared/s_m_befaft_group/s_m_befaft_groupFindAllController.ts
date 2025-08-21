import { s_m_befaft_groupFindAllUseCase } from "./s_m_befaft_groupFindAllUseCase";
import { s_m_befaft_groupRepository } from "./s_m_befaft_groupRepository";

const repository = new s_m_befaft_groupRepository();
const usecase = new s_m_befaft_groupFindAllUseCase(repository);

export async function s_m_befaft_groupFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}