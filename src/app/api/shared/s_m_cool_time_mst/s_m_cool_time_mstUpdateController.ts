import { s_m_cool_time_mstRepository } from "./s_m_cool_time_mstRepository";
import { s_m_cool_time_mstUpdateRequestDto } from "./s_m_cool_time_mstUpdateDto";
import { s_m_cool_time_mstUpdateUseCase } from "./s_m_cool_time_mstUpdateUseCase";

const repository = new s_m_cool_time_mstRepository();
const usecase = new s_m_cool_time_mstUpdateUseCase(repository);

export async function s_m_cool_time_mstUpdateController(req: s_m_cool_time_mstUpdateRequestDto) {
    return await usecase.execute(req);
}