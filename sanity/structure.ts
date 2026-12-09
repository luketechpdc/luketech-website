import type { StructureResolver } from "sanity/structure";
import { CheckmarkCircleIcon, UserIcon } from "@sanity/icons";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      // Singleton — only one availability badge document, always at the top
      S.listItem()
        .title("Availability Badge")
        .icon(CheckmarkCircleIcon)
        .child(
          S.editor()
            .schemaType("availabilityBadge")
            .documentId("availabilityBadge"),
        ),
      S.divider(),
      // Staff list, kept near the top because ID QR tokens are managed here
      S.listItem()
        .title("Staff")
        .icon(UserIcon)
        .child(S.documentTypeList("staff").title("Staff")),
      S.divider(),
      // Exclude singletons handled above so they don't duplicate
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !["availabilityBadge", "staff"].includes(listItem.getId() ?? ""),
      ),
    ]);
