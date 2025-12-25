import type { Request, Response } from "express";
export declare function getAll(req: Request, res: Response): void;
export declare function getById(req: Request, res: Response): Response<any, Record<string, any>> | undefined;
export declare function create(req: Request, res: Response): Response<any, Record<string, any>> | undefined;
export declare function update(req: Request, res: Response): Response<any, Record<string, any>> | undefined;
export declare function remove(req: Request, res: Response): Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=authors.controller.d.ts.map