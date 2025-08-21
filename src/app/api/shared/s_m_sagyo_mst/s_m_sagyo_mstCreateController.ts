import { s_m_sagyo_mstCreateRequestDto } from "./s_m_sagyo_mstCreateDto";
import { s_m_sagyo_mstCreateUsecase } from "./s_m_sagyo_mstCreateUseCase";
import { s_m_sagyo_mstRepository } from "./s_m_sagyo_mstRepository";

const repository = new s_m_sagyo_mstRepository();
const usecase = new s_m_sagyo_mstCreateUsecase(repository);

export async function s_m_sagyo_mstCreateController(req: s_m_sagyo_mstCreateRequestDto) {
    return await usecase.execute(req);
}