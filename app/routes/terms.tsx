import type { Route } from "./+types/terms";
import { LegalPage, legalMeta } from "~/components/legal/LegalPage";
import { TERMS } from "~/data/legal";

export function meta({}: Route.MetaArgs) {
  return legalMeta(TERMS);
}

export default function Terms() {
  return <LegalPage doc={TERMS} />;
}
