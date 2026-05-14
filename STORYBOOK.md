# Storybook Setup for Report Right

## 🎉 Installation Complete!

Storybook has been successfully installed and configured for your Next.js project with TypeScript and Tailwind CSS support.

## 📦 What's Included

- **@storybook/nextjs**: Next.js framework integration
- **@storybook/addon-essentials**: Essential addons (Controls, Actions, Docs, etc.)
- **@storybook/addon-interactions**: Interaction testing
- **@storybook/addon-links**: Navigate between stories
- **@storybook/blocks**: Documentation building blocks
- **@storybook/test**: Testing utilities

## 🚀 Getting Started

### Start Storybook Development Server

```bash
npm run storybook
```

This will start Storybook on `http://localhost:6006`

### Build Static Storybook

```bash
npm run build-storybook
```

This creates a static build in the `storybook-static` directory.

## 📁 Project Structure

```
Report Right 2025/
├── .storybook/
│   ├── main.ts          # Main configuration
│   └── preview.ts       # Global decorators and parameters
├── components/
│   ├── Button.tsx       # Example component
│   ├── Button.stories.tsx # Example stories
│   └── Introduction.stories.mdx # Welcome page
└── app/
    └── globals.css      # Global styles (imported in Storybook)
```

## 🎯 Creating Components and Stories

### 1. Create a Component

```typescript
// components/MyComponent.tsx
import React from 'react'

interface MyComponentProps {
  /** Component description */
  title: string
  /** Is it active? */
  isActive?: boolean
}

export const MyComponent = ({ title, isActive = false }: MyComponentProps) => {
  return (
    <div className={`p-4 rounded ${isActive ? 'bg-blue-500' : 'bg-gray-200'}`}>
      <h2 className="text-xl font-bold">{title}</h2>
    </div>
  )
}
```

### 2. Create Stories

```typescript
// components/MyComponent.stories.tsx
import type { Meta, StoryObj } from '@storybook/react'
import { MyComponent } from './MyComponent'

const meta: Meta<typeof MyComponent> = {
  title: 'Components/MyComponent',
  component: MyComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Hello World',
  },
}

export const Active: Story = {
  args: {
    title: 'Active Component',
    isActive: true,
  },
}
```

## 🎨 Features

- **Auto-generated Documentation**: Use JSDoc comments for automatic docs
- **Interactive Controls**: Test different props in real-time
- **Responsive Testing**: View components at different screen sizes
- **Accessibility Testing**: Built-in a11y addon
- **Visual Testing**: Compare component states

## 🔧 Configuration

### Story File Locations

Stories are automatically detected in:
- `app/**/*.stories.@(js|jsx|ts|tsx)`
- `components/**/*.stories.@(js|jsx|ts|tsx)`

### Tailwind CSS Support

Global styles from `app/globals.css` are automatically included in Storybook.

## 📝 Best Practices

1. **Start Small**: Begin with atomic components (buttons, inputs, etc.)
2. **Document Everything**: Use JSDoc comments for prop descriptions
3. **Test Edge Cases**: Create stories for different states and props
4. **Organize Stories**: Use consistent naming and folder structure
5. **Use Controls**: Make stories interactive with controls
6. **Write Tests**: Use interaction testing for user behavior

## 🎯 Next Steps

1. Create your first component in the `components` directory
2. Add stories for different states
3. Use the Controls panel to test props
4. Set up visual regression testing
5. Share your Storybook with the team

Happy component development! 🚀 