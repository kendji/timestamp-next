import { s_m_cool_time_mstCreateRequestDto } from "./s_m_cool_time_mstCreateDto";
import { s_m_cool_time_mstCreateUsecase } from "./s_m_cool_time_mstCreateUsecase";
import { s_m_cool_time_mstRepository } from "./s_m_cool_time_mstRepository";

const repository = new s_m_cool_time_mstRepository();
const usecase = new s_m_cool_time_mstCreateUsecase(repository);

export async function s_m_cool_time_mstCreateController(req: s_m_cool_time_mstCreateRequestDto) {
    return await usecase.execute(req);
}