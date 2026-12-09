import { type SchemaTypeDefinition } from "sanity";
import { availabilityBadgeType } from "./availabiltybadge";
import { homeProjectType } from "./homeProject";
import { projectType } from "./project";
import { staffType } from "./staff-page";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [projectType, homeProjectType, availabilityBadgeType, staffType],
};
