# Figma Addon for Storybook

## 🎨 Overview

The `@storybook/addon-designs` addon allows you to embed Figma designs directly in your Storybook stories, making it easy to compare your components with the original designs.

## 📦 Installation Complete

✅ Addon installed: `@storybook/addon-designs`
✅ Configuration updated in `.storybook/main.ts`

## 🔧 How to Use

### 1. Basic Figma Integration

Add the `design` parameter to any story:

```typescript
export const MyComponent: Story = {
  args: {
    // your component props
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/FIGMA_FILE_ID/FILE_NAME?node-id=NODE_ID',
    },
  },
}
```

### 2. Getting the Figma URL

1. **Open your Figma design**
2. **Right-click on the component/frame** you want to embed
3. **Select "Copy link"**
4. **Paste the URL** into the `url` field

### 3. Multiple Design Variants

You can show multiple design states:

```typescript
export const ButtonStates: Story = {
  parameters: {
    design: [
      {
        type: 'figma',
        name: 'Default State',
        url: 'https://www.figma.com/file/ABC123/Buttons?node-id=1%3A2',
      },
      {
        type: 'figma',
        name: 'Hover State',
        url: 'https://www.figma.com/file/ABC123/Buttons?node-id=1%3A3',
      },
      {
        type: 'figma',
        name: 'Active State',
        url: 'https://www.figma.com/file/ABC123/Buttons?node-id=1%3A4',
      },
    ],
  },
}
```

### 4. Other Supported Design Tools

The addon also supports:

```typescript
// Sketch
{
  type: 'sketch',
  url: 'https://www.sketch.com/s/...',
}

// Adobe XD
{
  type: 'xd',
  url: 'https://xd.adobe.com/view/...',
}

// InVision
{
  type: 'invision',
  url: 'https://invis.io/...',
}

// Images
{
  type: 'image',
  url: 'https://via.placeholder.com/300x200',
}
```

### 5. Global Configuration

You can set default design parameters in `.storybook/preview.ts`:

```typescript
export const parameters = {
  design: {
    type: 'figma',
    // default settings
  },
}
```

## 🎯 Best Practices

1. **Organize by Component**: Group related design variants together
2. **Use Meaningful Names**: Give clear names to different design states
3. **Keep URLs Updated**: Regularly check that Figma links are still valid
4. **Document Variants**: Add notes about different states and interactions

## 🔗 Example Usage

```typescript
// components/Button.stories.tsx
export const Primary: Story = {
  args: {
    primary: true,
    label: 'Primary Button',
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/YOUR_FIGMA_FILE_ID/Report-Right-Components?node-id=123%3A456',
    },
  },
}
```

## 🚀 Next Steps

1. **Replace the placeholder URL** in `Button.stories.tsx` with your actual Figma design
2. **Add design parameters** to your other component stories
3. **Restart Storybook** to see the Design tab in your stories
4. **Share with your team** for seamless design-to-code workflow

The Design tab will appear in your Storybook stories once you add valid Figma URLs! 🎨 