import type { Route } from "./+types/privacy";
import { LegalPage, legalMeta } from "~/components/legal/LegalPage";
import { PRIVACY } from "~/data/legal";

export function meta({}: Route.MetaArgs) {
  return legalMeta(PRIVACY);
}

export default function Privacy() {
  return <LegalPage doc={PRIVACY} />;
}
