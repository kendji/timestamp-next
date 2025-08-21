import { s_m_color_mstRepository } from "./s_m_color_mstRepository";
import { s_m_color_mstUpdateRequestDto } from "./s_m_color_mstUpdateDto";
import { s_m_color_mstUpdateUseCase } from "./s_m_color_mstUpdateUseCase";

const repository = new s_m_color_mstRepository();
const usecase = new s_m_color_mstUpdateUseCase(repository);

export async function s_m_color_mstUpdateController(req: s_m_color_mstUpdateRequestDto) {
    return await usecase.execute(req);
}