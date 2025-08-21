import { s_m_konsai_groupFindAllUseCase } from "./s_m_konsai_groupFindALlUseCase";
import { s_m_konsai_groupRepository } from "./s_m_konsai_groupRepository";

const repository = new s_m_konsai_groupRepository();
const usecase = new s_m_konsai_groupFindAllUseCase(repository);

export async function s_m_konsai_groupFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}