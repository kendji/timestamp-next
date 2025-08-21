import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_d_syo_koutei_sou_listRepository } from "./s_d_syo_koutei_sou_listRepository";
import { s_d_syo_koutei_sou_listFindByIdUseCase } from "./s_d_syo_koutei_sou_listFindByIdUseCase";

const repository = new s_d_syo_koutei_sou_listRepository();
const usecase = new s_d_syo_koutei_sou_listFindByIdUseCase(repository);

export async function s_d_syo_koutei_sou_listfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
