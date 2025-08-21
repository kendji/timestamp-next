import { s_m_cool_day_mstDeleteRequestDto } from "./s_m_cool_day_mstDeleteDto";
import { s_m_cool_day_mstDeleteUseCase } from "./s_m_cool_day_mstDeleteUseCase";
import { s_m_cool_day_mstRepository } from "./s_m_cool_day_mstRepository";

const repository = new s_m_cool_day_mstRepository();
const usecase = new s_m_cool_day_mstDeleteUseCase(repository);

export async function s_m_cool_day_msttDeleteController(req: s_m_cool_day_mstDeleteRequestDto) {
    return await usecase.execute(req);
}