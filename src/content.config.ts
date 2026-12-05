import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const option = z.object({
  name: z.string(),
  price: z.coerce.number().default(0),
  image: z.string().optional(),
});

const optionGroup = z.object({
  name: z.string(),
  selection: z.enum(['single', 'multiple']).default('single'),
  options: z.array(option).default([]),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['paper', 'sticker', 'acrylic', 'other']),
    type: z.string().default('อื่นๆ'),
    order: z.coerce.number().default(0),
    visible: z.boolean().default(true),
    cardImage: z.string().optional(),
    mainImage: z.string().optional(),
    thumbs: z.array(z.string()).default([]),
    templateUrl: z.string().optional(),
    priceTableImage: z.string().optional(),
    sideImage: z.string().optional(),
    sizeLabel: z.string().default('ขนาด'),
    sizes: z.array(z.string()).default([]),
    qtyLabel: z.string().default('จำนวนชิ้น'),
    priceLabel: z.string().default('ราคาตามตาราง'),
    materialGroups: z.array(optionGroup).default([]),
    extraGroups: z.array(optionGroup).default([]),
    requirements: z
      .array(z.object({ heading: z.string(), body: z.string().default('') }))
      .default([]),
  }),
});

export const collections = { services };
