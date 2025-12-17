<!--
Sync Impact Report:
- Version change: 1.0.0 → 1.0.0 (initial creation)
- Modified principles: None (new constitution)
- Added sections: All principles and sections
- Removed sections: None
- Templates requiring updates: ✅ .specify/templates/plan-template.md, ✅ .specify/templates/spec-template.md, ✅ .specify/templates/tasks-template.md
- Follow-up TODOs: None
-->
# AI-Native Driven Development – Docusaurus Book Constitution

## Core Principles

### Docusaurus Framework Standard
The book must be built using Docusaurus framework for documentation and content management. This provides built-in features like search, versioning, and responsive design. All book content must leverage Docusaurus' content organization and theming capabilities.

### Mobile-First Responsive Design
Design must follow mobile-first principles with responsive layouts that maintain visual appeal across all device sizes. Accessibility considerations must be integrated to ensure sufficient contrast ratios and usability on mobile devices.

### MDX Content Management
All book content must be authored in MDX format for easy future updates and flexibility. Content files must be organized in the /docs/ directory with consistent naming conventions. MDX components must be reusable and properly typed for maintainability.

### Performance Optimization
Page load times must remain under 2 seconds for First Contentful Paint (FCP). Bundle size must stay under 200KB excluding images. All components must be optimized for performance with lazy loading, code splitting, and minimal dependencies. Image optimization is mandatory for all assets.

### Dark/Light Mode Toggle
The application must provide a seamless dark/light mode toggle that persists user preferences. Both themes must meet accessibility standards with appropriate contrast ratios. Theme switching must not cause layout shifts or performance degradation.

### Full Accessibility Compliance
The website must achieve 100% accessibility compliance with proper ARIA attributes, keyboard navigation support, and screen reader compatibility. All interactive elements must be keyboard accessible and follow WCAG 2.1 AA standards. Semantic HTML must be used appropriately throughout.

## Technical Standards
All code must be written in TypeScript with strict mode enabled. Component reusability is mandatory - all components must be designed for reuse where applicable. The book must be organized into 5 chapters with clear navigation. Deployment must occur on GitHub Pages for static hosting.

## Development Workflow
All development must follow Docusaurus best practices and conventions. Testing must cover all critical user flows. Code reviews must verify compliance with all constitutional principles. Deployment must occur on GitHub Pages for production hosting.

## Governance
This constitution supersedes all other development practices and must be referenced during all architectural decisions. Amendments require explicit documentation and team approval. All pull requests must verify compliance with constitutional principles before merging. The constitution serves as the authoritative guide for all development decisions.

**Version**: 1.0.0 | **Ratified**: 2025-12-14 | **Last Amended**: 2025-12-14
