import { s_s_kihon_settingCreateRequestDto } from "./s_s_kihon_settingCreateDto";
import { s_s_kihon_settingCreateUsecase } from "./s_s_kihon_settingCreateUseCase";
import { s_s_kihon_settingRepository } from "./s_s_kihon_settingRepository";

const repository = new s_s_kihon_settingRepository();
const usecase = new s_s_kihon_settingCreateUsecase(repository);

export async function s_s_kihon_settingCreateController(req: s_s_kihon_settingCreateRequestDto) {
    return await usecase.execute(req);
}