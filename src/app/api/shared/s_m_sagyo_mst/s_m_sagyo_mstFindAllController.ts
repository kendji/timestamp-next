import { s_m_sagyo_mstFindAllUseCase } from "./s_m_sagyo_mstFindAllUseCase";
import { s_m_sagyo_mstRepository } from "./s_m_sagyo_mstRepository";

const repository = new s_m_sagyo_mstRepository();
const usecase = new s_m_sagyo_mstFindAllUseCase(repository);

export async function s_m_sagyo_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}