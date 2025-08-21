import { s_m_role_settingCreateRequestDto } from "./s_m_role_settingCreateDto";
import { s_m_role_settingCreateUsecase } from "./s_m_role_settingCreateUsecase";
import { s_m_role_settingRepository } from "./s_m_role_settingRepository";

const repository = new s_m_role_settingRepository();
const usecase = new s_m_role_settingCreateUsecase(repository);

export async function s_m_role_settingCreateController(req: s_m_role_settingCreateRequestDto) {
    return await usecase.execute(req);
}