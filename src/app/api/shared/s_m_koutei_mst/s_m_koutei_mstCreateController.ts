import { s_m_koutei_mstCreateRequestDto } from "./s_m_koutei_mstCreateDto";
import { s_m_koutei_mstCreateUseCase } from "./s_m_koutei_mstCreateUseCase";
import { s_m_koutei_mstRepository } from "./s_m_koutei_mstRepository";

const repository = new s_m_koutei_mstRepository();
const usecase = new s_m_koutei_mstCreateUseCase(repository);

export async function s_m_koutei_mstCreateController(req: s_m_koutei_mstCreateRequestDto) {
    return await usecase.execute(req);
}