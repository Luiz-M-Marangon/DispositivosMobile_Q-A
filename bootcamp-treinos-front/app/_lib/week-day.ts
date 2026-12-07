import dayjs from "dayjs";
import { GetWorkoutDay200WeekDay } from "./api/fetch-generated";

type WeekDay = GetWorkoutDay200WeekDay;

export const WEEK_DAY_LABELS: Record<WeekDay, string> = {
  MONDAY: "Segunda",
  TUESDAY: "Terça",
  WEDNESDAY: "Quarta",
  THURSDAY: "Quinta",
  FRIDAY: "Sexta",
  SATURDAY: "Sábado",
  SUNDAY: "Domingo",
};

export const WEEK_DAY_INITIALS = ["D", "S", "T", "Q", "Q", "S", "S"];

const WEEK_DAYS_BY_INDEX: WeekDay[] = [
  "SUNDAY",
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
];

export function isToday(weekDay: WeekDay) {
  return WEEK_DAYS_BY_INDEX[dayjs().day()] === weekDay;
}

const WEEK_DAYS_FROM_MONDAY: WeekDay[] = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

export function sortByWeekDay<T extends { weekDay: WeekDay }>(items: T[]) {
  return [...items].sort(
    (itemA, itemB) =>
      WEEK_DAYS_FROM_MONDAY.indexOf(itemA.weekDay) -
      WEEK_DAYS_FROM_MONDAY.indexOf(itemB.weekDay),
  );
}
