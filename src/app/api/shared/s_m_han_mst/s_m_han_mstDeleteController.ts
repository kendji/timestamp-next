import { s_m_han_mstDeleteRequestDto } from "./s_m_han_mstDeleteDto";
import { s_m_han_mstDeleteUseCase } from "./s_m_han_mstDeleteUseCase";
import { s_m_han_mstRepository } from "./s_m_han_mstRepository";

const repository = new s_m_han_mstRepository();
const usecase = new s_m_han_mstDeleteUseCase(repository);

export async function s_m_han_msttDeleteController(req: s_m_han_mstDeleteRequestDto) {
    return await usecase.execute(req);
}