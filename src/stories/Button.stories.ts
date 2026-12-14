import type { Meta, StoryObj } from '@storybook/react'
import { Button } from '@mui/material'

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: { variant: 'contained', children: 'Click me' },
}

export const Secondary: Story = {
  args: { variant: 'outlined', children: 'Click me' },
}