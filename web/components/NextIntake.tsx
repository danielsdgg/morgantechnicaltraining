import { cacheLife } from "next/cache";
import { nextIntake } from "@/lib/intake";

export default async function NextIntake() {
  "use cache";
  cacheLife("hours"); // re-checks the date automatically

  return nextIntake(new Date()).toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}
