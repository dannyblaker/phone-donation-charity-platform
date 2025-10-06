# Contributing to PhoneDonate

Thank you for your interest in contributing to PhoneDonate! This document provides guidelines for contributing to the project.

## How to Contribute

### Reporting Issues
- Use the GitHub issue tracker to report bugs
- Include detailed steps to reproduce the issue
- Provide information about your environment (OS, browser, Node.js version)

### Suggesting Features
- Open an issue to discuss new features before implementing
- Explain the use case and how it benefits users
- Consider backwards compatibility

### Pull Requests
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages
6. Push to your fork
7. Open a pull request

### Development Setup
1. Clone the repository
2. Run `npm install`
3. Copy `.env.example` to `.env.local` and configure Supabase
4. Set up the database using `supabase-schema.sql`
5. Run `npm run dev`

### Code Style
- Follow the existing code style
- Use TypeScript types where appropriate
- Write meaningful commit messages
- Add comments for complex logic

### Testing
- Test your changes locally
- Verify both user and admin functionality
- Check responsive design on different screen sizes
- Test authentication flows

## Project Structure
- `/src/views/` - Page components
- `/src/components/` - Reusable components
- `/src/stores/` - Pinia state management
- `/src/lib/` - Utility functions and configurations

## Questions?
Feel free to open an issue for questions about contributing!