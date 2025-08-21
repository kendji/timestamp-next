import { s_m_cool_day_mstCreateRequestDto } from "./s_m_cool_day_mstCreateDto";
import { s_m_cool_day_mstCreateUseCase } from "./s_m_cool_day_mstCreateUseCase";
import { s_m_cool_day_mstRepository } from "./s_m_cool_day_mstRepository";

const repository = new s_m_cool_day_mstRepository();
const usecase = new s_m_cool_day_mstCreateUseCase(repository);


export async function s_m_cool_day_mstCreateCOntroller(req: s_m_cool_day_mstCreateRequestDto) {
    return await usecase.execute(req);
}