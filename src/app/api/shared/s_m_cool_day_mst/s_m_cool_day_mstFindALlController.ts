import { s_m_cool_day_mstFindAllUseCase } from "./s_m_cool_day_mstFindALlUseCase";
import { s_m_cool_day_mstRepository } from "./s_m_cool_day_mstRepository";

const repository = new s_m_cool_day_mstRepository();
const usecase = new s_m_cool_day_mstFindAllUseCase(repository);

export async function s_m_cool_day_mstFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}