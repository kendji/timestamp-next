import { s_m_souchi_mstDeleteRequestDto } from "./s_m_souchi_mstDeleteDto";
import { s_m_souchi_mstDeleteUseCase } from "./s_m_souchi_mstDeleteUseCase";
import { s_m_souchi_mstRepository } from "./s_m_souchi_mstRepository";

const repository = new s_m_souchi_mstRepository();
const usecase = new s_m_souchi_mstDeleteUseCase(repository);

export async function s_m_souchi_msttDeleteController(req: s_m_souchi_mstDeleteRequestDto) {
    return await usecase.execute(req);
}