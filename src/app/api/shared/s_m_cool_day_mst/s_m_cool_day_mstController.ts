import { NextRequest, NextResponse } from "next/server";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_cool_day_mstRepository } from "./s_m_cool_day_mstRepository";
import { s_m_cool_day_mstFindByIdUseCase } from "./s_m_cool_day_mstFindByIdUseCase";

const repository = new s_m_cool_day_mstRepository();
const usecase = new s_m_cool_day_mstFindByIdUseCase(repository);

export async function s_m_cool_day_mstfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
