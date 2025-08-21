import { s_m_main_ganntRepository } from "./s_m_main_ganntRepository";
import { s_m_main_ganntUpdateRequestDto } from "./s_m_main_ganntUpdateDto";
import { s_m_main_ganntUpdateUseCase } from "./s_m_main_ganntUpdateUseCase";

const repository = new s_m_main_ganntRepository();
const usecase = new s_m_main_ganntUpdateUseCase(repository);

export async function s_m_main_ganntUpdateController(req: s_m_main_ganntUpdateRequestDto) {
    return await usecase.execute(req);
}