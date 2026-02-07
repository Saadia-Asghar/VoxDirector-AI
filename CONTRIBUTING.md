# 🤝 Contributing to VoxDirector AI

Thank you for your interest in contributing to VoxDirector AI! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Submitting Changes](#submitting-changes)
- [Reporting Bugs](#reporting-bugs)
- [Feature Requests](#feature-requests)

## 📜 Code of Conduct

By participating in this project, you agree to:

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on what is best for the community
- Show empathy towards other community members

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or higher
- Git
- A code editor (VS Code recommended)
- Gemini API key for testing

### Setup Development Environment

1. **Fork the repository**
   
   Click the "Fork" button on GitHub

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/VoxDirector-AI.git
   cd VoxDirector-AI
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/Saadia-Asghar/VoxDirector-AI.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Configure environment**
   ```bash
   npm run setup
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

## 🔄 Development Workflow

### 1. Create a Branch

Always create a new branch for your work:

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

Branch naming conventions:
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Adding tests
- `chore/` - Maintenance tasks

### 2. Make Changes

- Write clean, readable code
- Follow the coding standards (see below)
- Add comments for complex logic
- Update documentation if needed

### 3. Test Your Changes

```bash
# Type check
npm run type-check

# Build test
npm run build

# Preview production build
npm run preview
```

### 4. Commit Your Changes

Use clear, descriptive commit messages:

```bash
git add .
git commit -m "feat: add voice profile export feature"
```

Commit message format:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

### 5. Keep Your Branch Updated

```bash
git fetch upstream
git rebase upstream/main
```

### 6. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

## 💻 Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` type when possible
- Use meaningful variable and function names

```typescript
// Good
interface VoiceProfile {
  name: string;
  fingerprint: string;
  traits: string[];
}

// Avoid
const data: any = {};
```

### React Components

- Use functional components with hooks
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks
- Use proper prop types

```typescript
// Good
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ label, onClick, variant = 'primary' }) => {
  return <button onClick={onClick} className={variant}>{label}</button>;
};
```

### File Organization

```
components/
  ├── ComponentName.tsx       # Component implementation
  └── ComponentName.test.tsx  # Component tests (if applicable)

services/
  └── serviceName.ts          # Service implementation

types.ts                      # Shared type definitions
constants.tsx                 # Shared constants
```

### Styling

- Use Tailwind CSS classes
- Follow the existing design system
- Maintain responsive design
- Use CSS variables for theme colors

### Code Quality

- Remove console.logs before committing
- Handle errors gracefully
- Add loading states for async operations
- Provide user feedback for actions

## 📝 Submitting Changes

### Pull Request Process

1. **Update documentation** if needed
2. **Test thoroughly** on your local environment
3. **Create a pull request** with a clear title and description
4. **Link related issues** using keywords (Fixes #123)
5. **Wait for review** and address feedback

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Code refactoring

## Testing
- [ ] Tested locally
- [ ] Build passes
- [ ] Type check passes

## Screenshots (if applicable)
Add screenshots here

## Related Issues
Fixes #(issue number)
```

### Review Process

- Maintainers will review your PR
- Address any requested changes
- Once approved, your PR will be merged
- Your contribution will be credited

## 🐛 Reporting Bugs

### Before Reporting

1. Check if the bug has already been reported
2. Try to reproduce the bug
3. Gather relevant information

### Bug Report Template

```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Node version: [e.g., 18.0.0]

**Additional context**
Any other relevant information.
```

## 💡 Feature Requests

We welcome feature suggestions! Please provide:

1. **Clear description** of the feature
2. **Use case** - Why is this needed?
3. **Proposed solution** - How should it work?
4. **Alternatives** - Other approaches you've considered

### Feature Request Template

```markdown
**Is your feature request related to a problem?**
A clear description of the problem.

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
Other solutions or features you've considered.

**Additional context**
Any other context or screenshots.
```

## 🎯 Areas for Contribution

We especially welcome contributions in:

- **New voice effects** - Add more emotion types or voice styles
- **UI/UX improvements** - Enhance the user interface
- **Performance optimization** - Make the app faster
- **Accessibility** - Improve accessibility features
- **Documentation** - Improve or translate documentation
- **Testing** - Add unit or integration tests
- **Bug fixes** - Fix reported issues

## 🏆 Recognition

Contributors will be:
- Listed in the README
- Credited in release notes
- Mentioned in the contributors section

## 📞 Getting Help

- **Questions?** Open a discussion on GitHub
- **Stuck?** Ask in the issues section
- **Need guidance?** Tag maintainers in your PR

## 📚 Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Gemini API Docs](https://ai.google.dev/docs)

---

**Thank you for contributing to VoxDirector AI! 🎙️**
