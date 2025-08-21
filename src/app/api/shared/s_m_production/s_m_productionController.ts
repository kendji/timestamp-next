import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_productionRepository } from "./s_m_productionRepository";
import { s_m_productionFindByIdUseCase } from "./s_m_productionFindByIdUseCase";

const repository = new s_m_productionRepository();
const usecase = new s_m_productionFindByIdUseCase(repository);

export async function s_m_productionfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
