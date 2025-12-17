# AI Native Book

This is the documentation site for the AI Native Book: Building AI-First Applications with Spec-Driven Development.

## Overview

This book covers the principles and practices of building AI-native applications using Spec-Driven Development (SDD) methodologies. You'll learn about AI-native development fundamentals, implementation patterns, and best practices for creating intelligent applications.

## Chapters

1. Introduction to AI-Native Development
2. Foundational Principles
3. Implementation Patterns
4. Advanced Techniques
5. Future of AI-Native Development

## Development

### Prerequisites

- Node.js 20 or higher
- npm or yarn package manager

### Installation

1. Clone the repository
2. Navigate to the `docusaurus-book` directory
3. Install dependencies:

```bash
cd docusaurus-book
npm install
```

### Local Development

To start the development server:

```bash
npm run start
```

This will start a local development server at `http://localhost:3000` with live reloading.

### Building

To build the static site for production:

```bash
npm run build
```

The output will be in the `build` directory.

### Deployment

To deploy to GitHub Pages:

```bash
npm run deploy
```

Or use the GitHub Pages specific script:

```bash
npm run github-pages
```

## Project Structure

- `docs/` - Contains the book chapters in MDX format
- `src/` - Custom React components and styles
- `static/` - Static assets like images
- `docusaurus.config.ts` - Main Docusaurus configuration
- `sidebars.ts` - Navigation sidebar configuration

## Contributing

To add new content or make improvements:

1. Create or edit MDX files in the `docs/` directory
2. Update the sidebar configuration in `sidebars.ts` if needed
3. Test changes locally with `npm run start`
4. Submit a pull request with your changes

## License

This project is licensed under the MIT License.
