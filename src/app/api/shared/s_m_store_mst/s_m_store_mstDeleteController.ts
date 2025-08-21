import { s_m_store_mstDeleteRequestDto } from "./s_m_store_mstDeleteDto";
import { s_m_store_mstDeleteUseCase } from "./s_m_store_mstDeleteUseCase";
import { s_m_store_mstRepository } from "./s_m_store_mstRepository";

const repository = new s_m_store_mstRepository();
const usecase = new s_m_store_mstDeleteUseCase(repository);

export async function s_m_store_msttDeleteController(req: s_m_store_mstDeleteRequestDto) {
    return await usecase.execute(req);
}