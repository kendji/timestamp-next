import { s_m_color_mstDeleteRequestDto } from "./s_m_color_mstDeleteDto";
import { s_m_color_mstDeleteUseCase } from "./s_m_color_mstDeleteUseCase";
import { s_m_color_mstRepository } from "./s_m_color_mstRepository";

const repository = new s_m_color_mstRepository();
const usecase = new s_m_color_mstDeleteUseCase(repository);

export async function s_m_color_msttDeleteController(req: s_m_color_mstDeleteRequestDto) {
    return await usecase.execute(req);
}