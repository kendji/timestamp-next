import { s_s_kihon_settingDeleteRequestDto } from "./s_s_kihon_settingDeleteDto";
import { s_s_kihon_settingDeleteUseCase } from "./s_s_kihon_settingDeleteUseCase";
import { s_s_kihon_settingRepository } from "./s_s_kihon_settingRepository";

const repository = new s_s_kihon_settingRepository();
const usecase = new s_s_kihon_settingDeleteUseCase(repository);

export async function s_s_kihon_settingtDeleteController(req: s_s_kihon_settingDeleteRequestDto) {
    return await usecase.execute(req);
}