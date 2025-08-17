import type { Meta, StoryObj } from '@storybook/react'
import { InputField } from '../components/InputField'
import React, { useState } from 'react'

const meta = {
  title: 'Components/InputField',
  component: InputField,
  parameters: { layout: 'centered' }
} satisfies Meta<typeof InputField>
export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => {
    const [val, setVal] = useState('')
    return (
      <div className="w-[360px] space-y-4">
        <InputField label="Name" placeholder="Type..." value={val} onChange={(e) => setVal(e.target.value)} helperText="Helper goes here" variant="outlined" allowClear />
        <InputField label="Password" type="password" passwordToggle helperText="Toggle visibility" variant="filled" />
        <InputField label="Loading" placeholder="Loading..." loading variant="ghost" />
        <InputField label="Invalid" invalid errorMessage="Required field" />
      </div>
    )
  }
}