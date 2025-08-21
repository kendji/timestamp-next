import { s_m_befaft_group_syosaiFindAllUseCase } from "./s_m_befaft_group_syosaiFindAllUseCase";
import { s_m_befaft_group_syosaiRepository } from "./s_m_befaft_group_syosaiRepository";

const repository = new s_m_befaft_group_syosaiRepository();
const usecase = new s_m_befaft_group_syosaiFindAllUseCase(repository);

export async function s_m_befaft_group_syosaiFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}