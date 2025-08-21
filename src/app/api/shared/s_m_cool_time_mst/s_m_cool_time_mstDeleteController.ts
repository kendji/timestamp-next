import { s_m_cool_time_mstDeleteRequestDto } from "./s_m_cool_time_mstDeleteDto";
import { s_m_cool_time_mstDeleteUseCase } from "./s_m_cool_time_mstDeleteUseCase";
import { s_m_cool_time_mstRepository } from "./s_m_cool_time_mstRepository";

const repository = new s_m_cool_time_mstRepository();
const usecase = new s_m_cool_time_mstDeleteUseCase(repository);

export async function s_m_cool_time_mstDeleteController(req: s_m_cool_time_mstDeleteRequestDto) {
    return await usecase.execute(req);
}