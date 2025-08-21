import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_main_ganntRepository } from "./s_m_main_ganntRepository";
import { s_m_main_ganntFindByIdUseCase } from "./s_m_main_ganntFindByIdUseCase";

const repository = new s_m_main_ganntRepository();
const usecase = new s_m_main_ganntFindByIdUseCase(repository);

export async function s_m_main_ganntfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
