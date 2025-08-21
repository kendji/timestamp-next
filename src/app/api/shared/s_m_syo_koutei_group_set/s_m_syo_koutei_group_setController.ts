import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_syo_koutei_group_setRepository } from "./s_m_syo_koutei_group_setRepository";
import { s_m_syo_koutei_group_setFindByIdUseCase } from "./s_m_syo_koutei_group_setFindByIdUseCase";

const repository = new s_m_syo_koutei_group_setRepository();
const usecase = new s_m_syo_koutei_group_setFindByIdUseCase(repository);

export async function s_m_syo_koutei_group_setfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
