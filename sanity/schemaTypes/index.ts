import { type SchemaTypeDefinition } from 'sanity'
import { availabilityBadgeType } from './availabiltybadge'
import { homeProjectType } from './homeProject'
import { projectType } from './project'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [projectType, homeProjectType, availabilityBadgeType],
}