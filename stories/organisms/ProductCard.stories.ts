import { Meta, StoryObj } from '@storybook/vue3'
import ProductCard from '~/components/organisms/ProductCard.vue'
import type { Product } from '~/types'

// First product of database/dataset.jsonl, inlined so the story does not
// depend on a generated data file.
const sample: Product = {
  id: '14939',
  productDisplayName: 'Status Quo Men Solid Beige Shorts',
  brandName: 'Status Quo',
  price: 1699,
  imageUrls: {
    default: 'http://assets.myntassets.com/v1/images/style/properties/a8b0bb2e5c2dd232647d0da89de502f7_images.jpg'
  },
  masterCategory: 'Apparel',
  subCategory: 'Bottomwear',
  gender: 'Men',
  baseColour: 'Beige',
  usage: 'Casual'
}

const meta: Meta<typeof ProductCard> = {
  component: ProductCard,
  render: args => ({
    components: { ProductCard },
    setup: () => ({ args }),
    template: `
      <ProductCard v-bind="args" />
    `
  }),
  args: {
    product: sample
  }
}

export default meta

type Story = StoryObj<typeof ProductCard>

export const Default: Story = {
}
