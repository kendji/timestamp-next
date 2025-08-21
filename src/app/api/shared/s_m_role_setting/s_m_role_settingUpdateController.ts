import { s_m_role_settingRepository } from "./s_m_role_settingRepository";
import { s_m_role_settingUpdateRequestDto } from "./s_m_role_settingUpdateDto";
import { s_m_role_settingUpdateUseCase } from "./s_m_role_settingUpdateUSeCase";

const repository = new s_m_role_settingRepository();
const usecase = new s_m_role_settingUpdateUseCase(repository);

export async function s_m_role_settingUpdateController(req: s_m_role_settingUpdateRequestDto) {
    return await usecase.execute(req);
}