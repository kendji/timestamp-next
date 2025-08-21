import { s_m_color_mstCreateRequestDto } from "./s_m_color_mstCreateDto";
import { s_m_color_mstCreateUseCase } from "./s_m_color_mstCreateUseCase";
import { s_m_color_mstRepository } from "./s_m_color_mstRepository";

const repository = new s_m_color_mstRepository();
const usecase = new s_m_color_mstCreateUseCase(repository);

export async function s_m_color_mstCreateCOntroller(req: s_m_color_mstCreateRequestDto) {
    return await usecase.execute(req);
}