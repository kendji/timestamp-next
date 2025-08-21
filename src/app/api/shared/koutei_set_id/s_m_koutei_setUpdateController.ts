import { s_m_koutei_setRepository } from "./s_m_koutei_setRepository";
import { s_m_koutei_setUpdateRequestDto } from "./s_m_koutei_setUpdateDto";
import { s_m_koutei_setUpdateUseCase } from "./s_m_koutei_setUpdateUseCase";

const repository = new s_m_koutei_setRepository();
const usecase = new s_m_koutei_setUpdateUseCase(repository);

export async function s_m_koutei_setUpdateController(req: s_m_koutei_setUpdateRequestDto) {
    return await usecase.execute(req);
}