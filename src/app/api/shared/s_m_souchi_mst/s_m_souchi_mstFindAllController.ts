import { s_m_souchi_mstFindAllUseCase } from "./s_m_souchi_mstFindAllUseCase";
import { s_m_souchi_mstRepository } from "./s_m_souchi_mstRepository";

const repository = new s_m_souchi_mstRepository();
const usecase = new s_m_souchi_mstFindAllUseCase(repository);

export async function s_m_souchi_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}