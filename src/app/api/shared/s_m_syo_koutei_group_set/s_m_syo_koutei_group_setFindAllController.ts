import { s_m_role_settingFindAllUseCase } from "../s_m_role_setting/s_m_role_settingFindAllUseCase";
import { s_m_role_settingRepository } from "../s_m_role_setting/s_m_role_settingRepository";

const repository = new s_m_role_settingRepository();
const usecase = new s_m_role_settingFindAllUseCase(repository);

export async function s_m_role_settingFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}