import { s_m_koutei_setCreateRequestDto } from "./s_m_koutei_setCreateDto";
import { s_m_koutei_setCreateUseCase } from "./s_m_koutei_setCreateUseCase";
import { s_m_koutei_setRepository } from "./s_m_koutei_setRepository";

const repository = new s_m_koutei_setRepository();
const usecase = new s_m_koutei_setCreateUseCase(repository);

export async function s_m_koutei_setCreateCOntroller(req: s_m_koutei_setCreateRequestDto) {
    return await usecase.execute(req);
}