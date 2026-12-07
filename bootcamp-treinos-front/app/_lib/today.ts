import dayjs from "dayjs";

export function getTodayDate() {
  return dayjs().format("YYYY-MM-DD");
}
