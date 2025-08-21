import { NextRequest, NextResponse } from "next/server";
import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
import { s_m_koutei_setRepository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";

const repository = new s_m_koutei_setRepository();
const usecase = new s_m_koutei_setFindByIdUseCase(repository);

export async function s_m_koutei_setfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
