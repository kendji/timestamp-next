import { s_m_han_mstRepository } from "./s_m_han_mstRepository";
import { s_m_han_mstUpdateRequestDto } from "./s_m_han_mstUpdateDto";
import { s_m_han_mstUpdateUseCase } from "./s_m_han_mstUpdateUseCase";

const repository = new s_m_han_mstRepository();
const usecase = new s_m_han_mstUpdateUseCase(repository);

export async function s_m_han_mstUpdateController(req: s_m_han_mstUpdateRequestDto) {
    return await usecase.execute(req);
}