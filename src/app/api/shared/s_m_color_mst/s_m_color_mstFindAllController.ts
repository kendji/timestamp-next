import { s_m_color_mstFindAllUseCase } from "./s_m_color_mstFindAllUseCase";
import { s_m_color_mstRepository } from "./s_m_color_mstRepository";

const repository = new s_m_color_mstRepository();
const usecase = new s_m_color_mstFindAllUseCase(repository);

export async function s_m_color_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}