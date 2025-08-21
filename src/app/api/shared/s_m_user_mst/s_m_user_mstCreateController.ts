import { NextRequest } from "next/server";
import { s_m_user_mstCreateUseCase } from "./CreateUseCase";
import { s_m_user_mstRepository } from "./s_m_user_mstRepository";
import { s_m_user_mstCreateRequestDto } from "./CreateDto";

const repository = new s_m_user_mstRepository();
const usecase = new s_m_user_mstCreateUseCase(repository);

export async function s_m_user_mstCreateController(req: s_m_user_mstCreateRequestDto) {
    return await usecase.execute(req);
}