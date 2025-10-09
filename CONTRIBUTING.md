# 🤝 Contributing to LokalVerse 2.0

Terima kasih telah tertarik untuk berkontribusi pada LokalVerse 2.0! Kami sangat menghargai setiap kontribusi yang membantu platform ini berkembang.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Contributing Guidelines](#contributing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Guidelines](#issue-guidelines)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)

## 📜 Code of Conduct

Dengan berpartisipasi dalam proyek ini, Anda setuju untuk mengikuti [Code of Conduct](CODE_OF_CONDUCT.md). Kami berkomitmen untuk menyediakan lingkungan yang ramah dan inklusif untuk semua kontributor.

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm 8+
- Git
- Code editor (VS Code recommended)

### Fork and Clone
```bash
# Fork repository di GitHub
# Clone fork Anda
git clone https://github.com/YOUR_USERNAME/lokalverse-2.0.git
cd lokalverse-2.0

# Add upstream remote
git remote add upstream https://github.com/lokalverse/lokalverse-2.0.git
```

## 🛠️ Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
```
http://localhost:3000
```

### 4. Make Changes
- Edit files di `src/` directory
- Test changes di browser
- Ensure responsive design works

## 📝 Contributing Guidelines

### Types of Contributions
- 🐛 **Bug Fixes**: Perbaikan bug yang ada
- ✨ **New Features**: Fitur baru yang bermanfaat
- 📚 **Documentation**: Perbaikan atau penambahan dokumentasi
- 🎨 **UI/UX Improvements**: Peningkatan desain dan user experience
- ⚡ **Performance**: Optimasi performa
- 🔒 **Security**: Peningkatan keamanan
- 🧪 **Tests**: Penambahan atau perbaikan test

### Before Contributing
1. Check existing [issues](https://github.com/lokalverse/lokalverse-2.0/issues)
2. Create issue untuk diskusi fitur besar
3. Fork repository
4. Create feature branch
5. Make changes
6. Test thoroughly
7. Submit pull request

## 🔄 Pull Request Process

### 1. Create Branch
```bash
git checkout -b feature/amazing-feature
# atau
git checkout -b fix/bug-description
```

### 2. Make Changes
- Write clean, readable code
- Follow coding standards
- Add comments untuk kode kompleks
- Test changes thoroughly

### 3. Commit Changes
```bash
git add .
git commit -m "feat: add amazing feature"
# atau
git commit -m "fix: resolve bug in navigation"
```

### 4. Push Branch
```bash
git push origin feature/amazing-feature
```

### 5. Create Pull Request
- Fill out PR template
- Link related issues
- Add screenshots untuk UI changes
- Request review dari maintainers

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested on desktop
- [ ] Tested on mobile
- [ ] Tested on different browsers
- [ ] Performance tested

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

## 🐛 Issue Guidelines

### Bug Reports
```markdown
**Bug Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected Behavior**
What you expected to happen

**Actual Behavior**
What actually happened

**Environment**
- OS: [e.g. Windows 10]
- Browser: [e.g. Chrome 90]
- Version: [e.g. 2.0.0]

**Screenshots**
If applicable, add screenshots
```

### Feature Requests
```markdown
**Feature Description**
Clear description of the feature

**Use Case**
Why this feature would be useful

**Proposed Solution**
How you think it should work

**Alternatives**
Other solutions you've considered

**Additional Context**
Any other context about the feature
```

## 📏 Coding Standards

### HTML
- Use semantic HTML5 elements
- Include proper ARIA labels
- Validate HTML markup
- Use proper indentation (2 spaces)

### CSS
- Follow BEM methodology
- Use Tailwind CSS utilities
- Custom CSS dengan proper comments
- Mobile-first responsive design

### JavaScript
- Use ES6+ features
- Follow class-based architecture
- Use meaningful variable names
- Add JSDoc comments untuk functions
- Handle errors gracefully

### File Naming
- Use kebab-case untuk files
- Descriptive names
- Group related files

## 🧪 Testing

### Manual Testing
- [ ] Desktop browsers (Chrome, Firefox, Safari, Edge)
- [ ] Mobile devices (iOS, Android)
- [ ] Different screen sizes
- [ ] Performance testing
- [ ] Accessibility testing

### Automated Testing
```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint

# Run build test
npm run build
```

## 📚 Documentation

### Code Documentation
- Add JSDoc comments untuk functions
- Include README untuk complex features
- Update main README jika perlu
- Document API changes

### User Documentation
- Update user guides
- Add screenshots untuk new features
- Keep documentation up-to-date

## 🎨 Design Guidelines

### Color Palette
- Use defined CSS variables
- Maintain dark purple theme
- Ensure proper contrast ratios
- Test color accessibility

### Typography
- Use Space Grotesk untuk headings
- Use Inter untuk body text
- Maintain consistent font sizes
- Ensure readability

### Animations
- Keep animations smooth (60fps)
- Use appropriate easing functions
- Don't overuse animations
- Consider reduced motion preferences

## 🔍 Code Review Process

### For Contributors
- Respond to feedback promptly
- Make requested changes
- Ask questions jika tidak jelas
- Be open to suggestions

### For Reviewers
- Be constructive dan respectful
- Test changes thoroughly
- Provide clear feedback
- Approve when ready

## 🏷️ Release Process

### Versioning
- Follow semantic versioning
- Update CHANGELOG.md
- Tag releases properly
- Update documentation

### Release Checklist
- [ ] All tests pass
- [ ] Documentation updated
- [ ] Performance tested
- [ ] Security reviewed
- [ ] Changelog updated

## 📞 Getting Help

### Resources
- [Documentation](https://docs.lokalverse.com)
- [Discord Community](https://discord.gg/lokalverse)
- [GitHub Discussions](https://github.com/lokalverse/lokalverse-2.0/discussions)

### Contact
- **Email**: contributors@lokalverse.com
- **Discord**: LokalVerse Community
- **Twitter**: [@LokalVerse](https://twitter.com/lokalverse)

## 🙏 Recognition

Kontributor akan diakui di:
- README.md contributors section
- Release notes
- Community highlights
- Annual contributor recognition

## 📄 License

Dengan berkontribusi, Anda setuju bahwa kontribusi Anda akan dilisensikan di bawah [MIT License](LICENSE).

---

<div align="center">
  <p>🤝 Thank you for contributing to LokalVerse 2.0!</p>
  <p>Together, we're empowering local creativity with AI</p>
</div>
