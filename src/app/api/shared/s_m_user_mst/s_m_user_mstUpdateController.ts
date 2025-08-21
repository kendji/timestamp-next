import { s_m_user_mstRepository } from "./s_m_user_mstRepository";
import { s_m_user_mstUpdateRequestDto } from "./s_m_user_mstUpdateDto";
import { s_m_user_mstUpdateUseCase } from "./s_m_user_mstUpdateUsecase";

const repository = new s_m_user_mstRepository();
const usecase = new s_m_user_mstUpdateUseCase(repository);

export async function s_m_user_mstUpdateController(req: s_m_user_mstUpdateRequestDto) {
    return await usecase.execute(req);
}