import { NextRequest } from "next/server";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_store_mstRepository } from "./s_m_store_mstRepository";
import { s_m_store_mstFindByIdUseCase } from "./s_m_store_mstFindByIdUseCase";

const repository = new s_m_store_mstRepository();
const usecase = new s_m_store_mstFindByIdUseCase(repository);

export async function s_m_store_mstfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
