import { defineQuery } from "next-sanity";

export const PROJECTS_QUERY = defineQuery(/* groq */ `
  *[_type == "project"] | order(_createdAt asc) {
    _id,
    title,
    "slug": slug.current,
    type,
    location,
    description,
    image {
      _type,
      asset,
      hotspot,
      crop,
      alt
    }
  }
`);

export const HOME_PROJECTS_QUERY = defineQuery(/* groq */ `
  *[_type == "homeProject"] | order(_createdAt asc) {
    _id,
    title,
    type,
    location,
    image {
      _type,
      asset,
      hotspot,
      crop,
      alt
    }
  }
`);

export const AVAILABILITY_BADGE_QUERY = defineQuery(/* groq */ `
  *[_type == "availabilityBadge"][0] {
    status,
    message,
    responseTime
  }
`);

export const STAFF_BY_TOKEN_QUERY = defineQuery(/* groq */ `
  *[_type == "staff" && qrToken == $qrToken][0] {
    _id,
    name,
    staffId,
    position,
    status,
    badge,
    note,
    photo {
      _type,
      asset,
      hotspot,
      crop,
      alt
    }
  }
`);
