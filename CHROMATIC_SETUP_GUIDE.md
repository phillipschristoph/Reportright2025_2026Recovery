# Chromatic Setup Guide

## 🎯 Overview

Chromatic is a cloud service that publishes your Storybook, provides visual testing, and enables team collaboration. Your Storybook will be available at a public URL that you can share with your team.

## 📦 Installation Complete

✅ `chromatic` package installed

## 🚀 Getting Started

### Step 1: Sign up for Chromatic

1. **Visit**: [chromatic.com](https://www.chromatic.com)
2. **Sign up** with your GitHub account (recommended)
3. **Create a new project** or connect an existing repository

### Step 2: Get Your Project Token

1. **Go to your Chromatic dashboard**
2. **Select your project** 
3. **Copy your project token** (it looks like: `chpt_xxxxxxxxxxxxxxx`)

### Step 3: Publish Your Storybook

Run this command with your actual project token:

```bash
npx chromatic --project-token=chpt_xxxxxxxxxxxxxxx
```

**OR** set up environment variable:

```bash
# Create .env file (add to .gitignore)
echo "CHROMATIC_PROJECT_TOKEN=chpt_xxxxxxxxxxxxxxx" > .env
```

Then run:
```bash
npx chromatic
```

### Step 4: Add to Package.json Scripts

Add this to your `package.json` scripts:

```json
{
  "scripts": {
    "chromatic": "chromatic --exit-zero-on-changes"
  }
}
```

## 🔧 Configuration Options

### Basic chromatic.config.json

```json
{
  "projectToken": "chpt_xxxxxxxxxxxxxxx",
  "buildScriptName": "build-storybook",
  "exitZeroOnChanges": true,
  "autoAcceptChanges": false
}
```

### Advanced Configuration

```json
{
  "projectToken": "chpt_xxxxxxxxxxxxxxx",
  "buildScriptName": "build-storybook",
  "exitZeroOnChanges": true,
  "autoAcceptChanges": false,
  "ignoreLastBuildOnBranch": "main",
  "skip": "dependabot/**",
  "externals": {
    "public/**": "public"
  }
}
```

## 📋 Getting Story URLs

Once your Storybook is published on Chromatic:

### 1. Sign in to Chromatic
- Go to [chromatic.com](https://www.chromatic.com)
- Sign in with your account

### 2. Navigate to Your Published Storybook
- Click on your project
- Click "View Storybook" or the Storybook URL

### 3. Copy Story URLs
- Navigate to any story in your published Storybook
- Copy the URL from the address bar
- URLs will look like: `https://main--[project-id].chromatic.com/?path=/story/example-button--primary`

## 🎨 Integration with Figma Addon

You can use Chromatic story URLs in your Figma addon:

```typescript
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
    // Link to the published story
    chromatic: {
      url: 'https://main--your-project.chromatic.com/?path=/story/example-button--primary'
    }
  },
}
```

## 🔄 Continuous Integration

### GitHub Actions

Create `.github/workflows/chromatic.yml`:

```yaml
name: 'Chromatic'

on: push

jobs:
  chromatic-deployment:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
        with:
          fetch-depth: 0
      
      - name: Install dependencies
        run: npm ci
      
      - name: Publish to Chromatic
        uses: chromaui/action@v1
        with:
          projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
```

### Environment Variables

Add to your `.env` file (and `.gitignore`):

```bash
# .env
CHROMATIC_PROJECT_TOKEN=chpt_xxxxxxxxxxxxxxx

# .gitignore
.env
```

## 🎯 Benefits of Using Chromatic

1. **Visual Testing**: Automatic screenshot comparison
2. **Team Collaboration**: Share and review components
3. **Public Storybook**: Shareable URL for stakeholders
4. **Version History**: Track changes over time
5. **Integration**: Works with GitHub, GitLab, Bitbucket

## 📱 Next Steps

1. **Sign up** for Chromatic account
2. **Get your project token**
3. **Run your first publish**: `npx chromatic --project-token=YOUR_TOKEN`
4. **Share the URL** with your team
5. **Set up CI/CD** for automatic deployments

## 🔗 Useful Links

- [Chromatic Documentation](https://www.chromatic.com/docs/)
- [Storybook + Chromatic Guide](https://storybook.js.org/docs/sharing/publish-storybook)
- [Visual Testing Best Practices](https://www.chromatic.com/docs/test)

Once you complete these steps, you'll have a published Storybook on Chromatic and can copy story URLs directly from the address bar! 🚀 