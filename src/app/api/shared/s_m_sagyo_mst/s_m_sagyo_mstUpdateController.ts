import { s_m_sagyo_mstRepository } from "./s_m_sagyo_mstRepository";
import { s_m_sagyo_mstUpdateRequestDto } from "./s_m_sagyo_mstUpdateDto";
import { s_m_sagyo_mstUpdateUseCase } from "./s_m_sagyo_mstUpdateUseCase";

const repository = new s_m_sagyo_mstRepository();
const usecase = new s_m_sagyo_mstUpdateUseCase(repository);

export async function s_m_sagyo_mstUpdateController(req: s_m_sagyo_mstUpdateRequestDto) {
    return await usecase.execute(req);
}