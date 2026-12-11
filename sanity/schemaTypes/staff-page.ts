import { defineField, defineType } from "sanity";
import { UserIcon } from "@sanity/icons";

import {
  STAFF_BADGE_OPTIONS,
  STAFF_STATUS_OPTIONS,
  generateStaffToken,
} from "@/utils/staff";
import { StaffQrTokenInput } from "../components/StaffQrTokenInput";

export const staffType = defineType({
  name: "staff",
  title: "Staff",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({
      name: "name",
      title: "Full name",
      type: "string",
      validation: (rule) => rule.required().min(2).max(120),
    }),
    defineField({
      name: "position",
      title: "Position",
      type: "string",
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: "staffId",
      title: "Staff ID",
      type: "string",
      description:
        "Human-readable ID printed on the staff card (optional). Shown on the profile page after the QR code is scanned.",
      placeholder: "e.g. LT-001",
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
          description:
            "Defaults to the staff member's name on the profile page when left empty.",
        }),
      ],
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      description:
        "Shown on the profile page after the ID QR code is scanned. Use Suspended to flag an ID that should not grant access, and Exited when the staff member has left the company.",
      options: {
        list: STAFF_STATUS_OPTIONS,
        layout: "radio",
      },
      initialValue: "active",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "badge",
      title: "Badge",
      type: "string",
      options: {
        list: STAFF_BADGE_OPTIONS,
        layout: "dropdown",
      },
      initialValue: "permanent",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "note",
      title: "Note",
      type: "text",
      rows: 3,
      description:
        "Optional note shown on the profile page (for example, a duty post or leave date).",
    }),
    defineField({
      name: "qrToken",
      title: "QR token",
      type: "string",
      description:
        "Generated automatically when the record is created. Use the Download QR button to get a print-ready PNG for the ID card, and do not change the token after the ID has been printed.",
      initialValue: () => generateStaffToken(),
      components: {
        input: StaffQrTokenInput,
      },
      validation: (rule) =>
        rule.required().custom(async (value: string | undefined, context) => {
          if (!value) {
            return "A QR token is required before this staff ID can be published.";
          }

          const documentId = context.document?._id?.replace(/^drafts\./, "");
          const client = context.getClient({ apiVersion: "2026-08-08" });
          const duplicates = (await client.fetch(
            /* groq */ `count(
              *[
                _type == "staff" &&
                qrToken == $qrToken &&
                _id != $publishedId &&
                _id != $draftId
              ]
            )`,
            {
              qrToken: value,
              publishedId: documentId ?? "",
              draftId: documentId ? `drafts.${documentId}` : "",
            },
          )) as number;

          if (duplicates > 0) {
            return "This QR token is already used by another staff member. Generate a new token.";
          }

          return true;
        }),
    }),
  ],
  orderings: [
    {
      title: "Name (A-Z)",
      name: "nameAsc",
      by: [{ field: "name", direction: "asc" }],
    },
    {
      title: "Newest first",
      name: "newest",
      by: [{ field: "_createdAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "position",
      media: "photo",
    },
  },
});
