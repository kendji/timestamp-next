import { s_m_cool_day_mstRepository } from "./s_m_cool_day_mstRepository";
import { s_m_cool_day_mstUpdateRequestDto } from "./s_m_cool_day_mstUpdateDto";
import { s_m_cool_day_mstUpdateUseCase } from "./s_m_cool_day_mstUpdateUseCase";

const repository = new s_m_cool_day_mstRepository();
const usecase = new s_m_cool_day_mstUpdateUseCase(repository);

export async function s_m_cool_day_mstUpdateController(req: s_m_cool_day_mstUpdateRequestDto) {
    return await usecase.execute(req);
}