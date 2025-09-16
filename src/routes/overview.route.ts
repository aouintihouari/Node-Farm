import { Router } from "express";

import { getOverview } from "../controllers/overview.controller";

const router = Router();

router.get(["/", "/overview"], getOverview);

export default router;
