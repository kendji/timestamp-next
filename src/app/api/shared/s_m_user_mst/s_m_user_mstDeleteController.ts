import { s_m_user_mstDeleteRequestDto } from "./s_m_user_mstDeleteDto";
import { s_m_user_mstDeleteUseCase } from "./s_m_user_mstDeleteUsecase";
import { s_m_user_mstRepository } from "./s_m_user_mstRepository";

const repository = new s_m_user_mstRepository();
const usecase = new s_m_user_mstDeleteUseCase(repository);

export async function s_m_user_msttDeleteController(req: s_m_user_mstDeleteRequestDto) {
    return await usecase.execute(req);
}