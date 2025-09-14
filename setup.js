#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Azure Data Migration Dashboard...\n');

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  const envContent = `# API Configuration
REACT_APP_API_BASE_URL=http://localhost:3001/api

# Optional: Authentication token for API calls
# REACT_APP_AUTH_TOKEN=your-auth-token-here
`;
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env file with default API configuration');
} else {
  console.log('ℹ️  .env file already exists');
}

console.log('\n📦 Installing dependencies...');
console.log('Run: npm install');
console.log('\n🎯 Starting development server...');
console.log('Run: npm start');
console.log('\n🌐 Open http://localhost:3000 in your browser');
console.log('\n✨ Setup complete! Happy coding!');
