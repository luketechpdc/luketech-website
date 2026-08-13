import type {StructureResolver} from 'sanity/structure'
import {CheckmarkCircleIcon} from '@sanity/icons'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      // Singleton — only one availability badge document, always at the top
      S.listItem()
        .title('Availability Badge')
        .icon(CheckmarkCircleIcon)
        .child(
          S.editor()
            .schemaType('availabilityBadge')
            .documentId('availabilityBadge'),
        ),
      S.divider(),
      // Exclude the availabilityBadge type so it doesn't duplicate the singleton above
      ...S.documentTypeListItems().filter(
        (listItem) => listItem.getId() !== 'availabilityBadge',
      ),
    ])
