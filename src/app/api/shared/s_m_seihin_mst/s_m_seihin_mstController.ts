import { NextRequest } from "next/server";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_seihin_mstRepository } from "./s_m_seihin_mstRepository";
import { s_m_seihin_mstFindByIdUseCase } from "./s_m_seihin_mstFindByIdUseCase";

const repository = new s_m_seihin_mstRepository();
const usecase = new s_m_seihin_mstFindByIdUseCase(repository);

export async function s_m_seihin_mstfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
