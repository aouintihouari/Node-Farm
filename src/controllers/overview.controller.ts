import { Request, Response } from "express";

import data from "../dev-data/data.json";

import { templateOverview, templateCard } from "../utils/templates";
import { replaceTemplate } from "../utils/replaceTemplate";

export const getOverview = (_: Request, res: Response) => {
  const cardsHtml = (data || [])
    .map((prod: any) => replaceTemplate(templateCard, prod))
    .join("");

  const output = templateOverview.replace("{%PRODUCT_CARDS%}", cardsHtml);

  res.send(output);
};
