# Contributing to WiFi Billing System

## Code Style
- Use const/let instead of var
- Follow camelCase for variables and functions
- Use arrow functions when appropriate
- Comment complex logic

## Backend Guidelines
- Keep routes focused on HTTP handling
- Separate business logic where possible
- Use async/await for promises
- Validate input thoroughly
- Return appropriate HTTP status codes

## Frontend Guidelines
- Use functional components and hooks
- Keep components focused and small
- Extract reusable logic into custom hooks
- Use meaningful variable and component names
- Keep state management simple

## Git Workflow
1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes and test
3. Commit with clear messages: `git commit -m "Add: description of changes"`
4. Push to branch: `git push origin feature/your-feature`
5. Create pull request

## Testing
- Test all CRUD operations
- Verify authentication works
- Test error handling
- Check mobile responsiveness

## Commit Messages
- `Add: new feature or file`
- `Fix: bug fix`
- `Update: modification to existing code`
- `Remove: delete code or files`
- `Refactor: code structure change without functionality change`

Example:
```
Add: invoice generation endpoint

Description of what was added and why.
```

## Pull Request Process
1. Update tests if applicable
2. Update documentation
3. Request review from maintainers
4. Address feedback and re-request review

## Reporting Issues
Include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots/logs if applicable
- Environment details (OS, Node version, etc.)
