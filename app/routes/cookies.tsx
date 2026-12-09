import type { Route } from "./+types/cookies";
import { LegalPage, legalMeta } from "~/components/legal/LegalPage";
import { COOKIES } from "~/data/legal";

export function meta({}: Route.MetaArgs) {
  return legalMeta(COOKIES);
}

export default function Cookies() {
  return <LegalPage doc={COOKIES} />;
}
