import type { Route } from "./+types/image-copyright";
import { LegalPage, legalMeta } from "~/components/legal/LegalPage";
import { IMAGE_COPYRIGHT } from "~/data/legal";

export function meta({}: Route.MetaArgs) {
  return legalMeta(IMAGE_COPYRIGHT);
}

export default function ImageCopyright() {
  return <LegalPage doc={IMAGE_COPYRIGHT} />;
}
