module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',     // New feature
        'fix',      // Bug fix
        'docs',     // Documentation
        'style',    // Formatting
        'refactor', // Code restructuring
        'test',     // Test related
        'chore',    // Maintenance tasks
        'ci',       // CI/CD
        'build',    // Build system
        'perf',     // Performance
        'revert'    // Revert changes
      ]
    ],
    'subject-case': [0]
  }
};
