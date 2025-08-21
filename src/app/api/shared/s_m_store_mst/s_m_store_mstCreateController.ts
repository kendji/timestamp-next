import { s_m_souchi_mstCreateRequestDto } from "../s_m_souchi_mst/s_m_souchi_mstCreateDto";
import { s_m_souchi_mstCreateUsecase } from "../s_m_souchi_mst/s_m_souchi_mstCreateUseCase";
import { s_m_souchi_mstRepository } from "../s_m_souchi_mst/s_m_souchi_mstRepository";

const repository = new s_m_souchi_mstRepository();
const usecase = new s_m_souchi_mstCreateUsecase(repository);

export async function s_m_souchi_mstCreateController(req: s_m_souchi_mstCreateRequestDto) {
    return await usecase.execute(req);
}