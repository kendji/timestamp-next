import { s_m_han_mstCreateRequestDto } from "./s_m_han_mstCreateDto";
import { s_m_han_mstCreateUseCase } from "./s_m_han_mstCreateUseCase";
import { s_m_han_mstRepository } from "./s_m_han_mstRepository";

const repository = new s_m_han_mstRepository();
const usecase = new s_m_han_mstCreateUseCase(repository);

export async function s_m_han_mstCreateCOntroller(req: s_m_han_mstCreateRequestDto) {
    return await usecase.execute(req);
}