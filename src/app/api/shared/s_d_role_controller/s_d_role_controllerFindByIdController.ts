import { NextRequest, NextResponse } from "next/server";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_d_role_controllerRepository } from "./s_d_rolerRepository";
import { s_d_role_FindByIdUseCase } from "./s_d_role_controllerFindByIdUseCase";

const repository = new s_d_role_controllerRepository();
const usecase = new s_d_role_FindByIdUseCase(repository);

export async function s_d_role_controllerfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
