import {
  fromDateTimeLocalValue,
  toDateTimeLocalValue,
} from "../../../utils/toDateTimeLocalValue";

export function defaultScheduleAt() {
  const now = Date.now();
  let value = toDateTimeLocalValue(new Date(now));
  let instant = fromDateTimeLocalValue(value);

  if (instant.getTime() <= now) {
    instant = new Date(instant.getTime() + 60_000);
    value = toDateTimeLocalValue(instant);
  }

  return value;
}
