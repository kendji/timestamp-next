import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";

// const repository = new Repository();
// const usecase = new FindByIdUseCase(repository);

export async function findByIdController(req: NextRequest) {
    // return await handleGetRequest(req, usecase);
}
