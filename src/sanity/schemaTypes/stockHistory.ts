// sanity/schemas/stockHistory.ts

export const stockHistory = {
  name: 'stockHistory',
  title: 'Stock History',
  type: 'document',
  fields: [
    {
      name: 'product',
      title: 'Product',
      type: 'reference',
      to: [{ type: 'product' }],
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          { title: 'Add Stock', value: 'add' },
          { title: 'Remove Stock', value: 'remove' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'quantity',
      title: 'Quantity Changed',
      type: 'number',
      validation: (Rule: any) => Rule.required().min(1),
    },
    {
      name: 'stockBefore',
      title: 'Stock Before',
      type: 'number',
    },
    {
      name: 'stockAfter',
      title: 'Stock After',
      type: 'number',
    },
    {
      name: 'note',
      title: 'Note',
      type: 'string',
    },
    {
      name: 'updatedAt',
      title: 'Updated At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },
  ],
  orderings: [
    {
      title: 'Date, Newest First',
      name: 'dateDesc',
      by: [{ field: 'updatedAt', direction: 'desc' }],
    },
  ],
}