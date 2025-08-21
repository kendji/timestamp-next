import { s_m_sagyo_mstDeleteRequestDto } from "./s_m_sagyo_mstDeleteDto";
import { s_m_sagyo_mstDeleteUseCase } from "./s_m_sagyo_mstDeleteUseCase";
import { s_m_sagyo_mstRepository } from "./s_m_sagyo_mstRepository";

const repository = new s_m_sagyo_mstRepository();
const usecase = new s_m_sagyo_mstDeleteUseCase(repository);

export async function s_m_sagyo_msttDeleteController(req: s_m_sagyo_mstDeleteRequestDto) {
    return await usecase.execute(req);
}