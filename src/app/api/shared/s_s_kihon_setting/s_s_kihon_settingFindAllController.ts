import { s_s_kihon_settingFindAllUseCase } from "./s_s_kihon_settingFindAllUseCase";
import { s_s_kihon_settingRepository } from "./s_s_kihon_settingRepository";

const repository = new s_s_kihon_settingRepository();
const usecase = new s_s_kihon_settingFindAllUseCase(repository);

export async function s_s_kihon_settingFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}