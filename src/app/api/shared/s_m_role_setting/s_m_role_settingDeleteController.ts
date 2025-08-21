import { s_m_role_settingDeleteRequestDto } from "./s_m_role_settingDeleteDto";
import { s_m_role_settingDeleteUseCase } from "./s_m_role_settingDeleteUseCase";
import { s_m_role_settingRepository } from "./s_m_role_settingRepository";

const repository = new s_m_role_settingRepository();
const usecase = new s_m_role_settingDeleteUseCase(repository);

export async function s_m_role_settingtDeleteController(req: s_m_role_settingDeleteRequestDto) {
    return await usecase.execute(req);
}