import { s_d_syo_koutei_sou_listRepository } from "./s_d_syo_koutei_sou_listRepository";
import { s_d_syo_koutei_sou_listUpdateRequestDto } from "./s_d_syo_koutei_sou_listUpdateDto";
import { s_d_syo_koutei_sou_listUpdateUseCase } from "./s_d_syo_koutei_sou_listUpdateUseCase";

const repository = new s_d_syo_koutei_sou_listRepository();
const usecase = new s_d_syo_koutei_sou_listUpdateUseCase(repository);

export async function s_d_syo_koutei_sou_listUpdateController(req: s_d_syo_koutei_sou_listUpdateRequestDto) {
    return await usecase.execute(req);
}