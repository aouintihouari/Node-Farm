import { Request, Response } from "express";

import data from "../dev-data/data.json";

import { templateProduct } from "../utils/templates";
import { replaceTemplate } from "../utils/replaceTemplate";

export const getProduct = (req: Request, res: Response) => {
  const { id } = req.query;
  const product = (data || []).find((p: any) => p.id === Number(id));

  if (!product) return res.status(404).send("<h1>Product not found</h1>");

  const output = replaceTemplate(templateProduct, product);
  res.send(output);
};
