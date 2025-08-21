import { s_m_koutei_setDeleteRequestDto } from "./s_m_koutei_setDeleteDto";
import { s_m_koutei_setDeleteUseCase } from "./s_m_koutei_setDeleteUseCase";
import { s_m_koutei_setRepository } from "./s_m_koutei_setRepository";

const repository = new s_m_koutei_setRepository();
const usecase = new s_m_koutei_setDeleteUseCase(repository);

export async function s_m_koutei_settDeleteController(req: s_m_koutei_setDeleteRequestDto) {
    return await usecase.execute(req);
}