import { s_m_souchi_mstRepository } from "../s_m_souchi_mst/s_m_souchi_mstRepository";
import { s_m_souchi_mstUpdatedRequestDto } from "./s_m_souchi_mstUpdateDto";
import { s_m_souchi_mstUpdateUseCase } from "./s_m_souchi_mstUpdateUseCase";

const repository = new s_m_souchi_mstRepository();
const usecase = new s_m_souchi_mstUpdateUseCase(repository);

export async function s_m_souchi_mstUpdateController(req: s_m_souchi_mstUpdatedRequestDto) {
    return await usecase.execute(req);
}