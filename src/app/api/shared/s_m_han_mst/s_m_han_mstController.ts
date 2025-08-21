import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_han_mstRepository } from "./s_m_han_mstRepository";
import { s_m_han_mstFindByIdUseCase } from "./s_m_han_mstFindByIdUseCase";

const repository = new s_m_han_mstRepository();
const usecase = new s_m_han_mstFindByIdUseCase(repository);

export async function s_m_han_mstfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
