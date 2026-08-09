import { createImageUrlBuilder } from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export type { SanityImageSource }

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

export const getImageUrl = (source: SanityImageSource, width = 1600) => {
  if (!source) return ''
  return urlFor(source).width(width).auto('format').fit('crop').url()
}