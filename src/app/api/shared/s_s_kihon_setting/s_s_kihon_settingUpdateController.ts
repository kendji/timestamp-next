import { s_s_kihon_settingRepository } from "./s_s_kihon_settingRepository";
import { s_s_kihon_settingUpdateRequestDto } from "./s_s_kihon_settingUpdateDto";
import { s_s_kihon_settingUpdateUseCase } from "./s_s_kihon_settingUpdateUseCase";

const repository = new s_s_kihon_settingRepository();
const usecase = new s_s_kihon_settingUpdateUseCase(repository);

export async function s_s_kihon_settingUpdateController(req: s_s_kihon_settingUpdateRequestDto) {
    return await usecase.execute(req);
}