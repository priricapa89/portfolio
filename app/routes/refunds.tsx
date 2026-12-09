import type { Route } from "./+types/refunds";
import { LegalPage, legalMeta } from "~/components/legal/LegalPage";
import { REFUNDS } from "~/data/legal";

export function meta({}: Route.MetaArgs) {
  return legalMeta(REFUNDS);
}

export default function Refunds() {
  return <LegalPage doc={REFUNDS} />;
}
