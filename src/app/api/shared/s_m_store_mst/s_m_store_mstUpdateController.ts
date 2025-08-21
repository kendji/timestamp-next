import { s_m_store_mstRepository } from "./s_m_store_mstRepository";
import { s_m_store_mstUpdateRequestDto } from "./s_m_store_mstUpdateDto";
import { s_m_store_mstUpdateUseCase } from "./s_m_store_mstUpdateUseCase";

const repository = new s_m_store_mstRepository();
const usecase = new s_m_store_mstUpdateUseCase(repository);

export async function s_m_store_mstUpdateController(req: s_m_store_mstUpdateRequestDto) {
    return await usecase.execute(req);
}