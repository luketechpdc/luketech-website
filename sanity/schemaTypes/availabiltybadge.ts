import { defineField, defineType } from 'sanity'
import { CheckmarkCircleIcon } from '@sanity/icons'

export const availabilityBadgeType = defineType({
  name: 'availabilityBadge',
  title: 'Availability Badge',
  type: 'document',
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: 'status',
      title: 'Availability Status',
      type: 'string',
      description:
        'Controls the availability indicator shown on the website.',
      options: {
        list: [
          { title: 'Available', value: 'available' },
          { title: 'Unavailable', value: 'unavailable' },
        ],
        layout: 'radio',
      },
      initialValue: 'available',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'message',
      title: 'Message',
      type: 'string',
      description:
        'Short text shown next to the availability dot (e.g., "Currently accepting new projects").',
      initialValue: 'Currently accepting new projects',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'responseTime',
      title: 'Response Time',
      type: 'string',
      description:
        'Optional note about how quickly you respond (e.g., "Response time: within 24 hours").',
      initialValue: 'Response time: within 24 hours.',
    }),
  ],
  preview: {
    select: {
      title: 'status',
      subtitle: 'message',
    },
    prepare(selection) {
      return {
        title: selection.title === 'available' ? 'Available' : 'Unavailable',
        subtitle: selection.subtitle,
      }
    },
  },
})
