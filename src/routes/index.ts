import { Router } from "express";

import overviewRoutes from "./overview.route";
import productsRoutes from "./product.route";

const router = Router();

router.use(overviewRoutes);
router.use(productsRoutes);

export default router;
