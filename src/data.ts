import type { Framework, Survey } from "../data/index.d.ts";
import { frameworks as data } from "../data/index.js";

export type SurveyType = "year" | "retention" | "interest" | "usage" | "awareness";
export const surveys : string[] =  ["retention", "interest", "usage", "awareness"];
export function isSurveyType(value: string): value is SurveyType {
  return surveys.includes(value);
}
export const frameworks: Framework[] = data;

export const startYear : number = [...data].sort((a, b) => (a.surveys[0].year - b.surveys[0].year))[0].surveys[0].year;
export const endYear : number = [...data].sort((a, b) => (b.surveys[0].year - a.surveys[0].year))[0].surveys[0].year;