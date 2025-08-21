import { s_m_konsai_group_syosaiFindAllUseCase } from "./s_m_konsai_group_syosaiFinadAllUseCase";
import { s_m_konsai_group_syosaiRepository } from "./s_m_konsai_group_syosaiRepository";

const repository = new s_m_konsai_group_syosaiRepository();
const usecase = new s_m_konsai_group_syosaiFindAllUseCase(repository);

export async function s_m_konsai_group_syosaiFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}