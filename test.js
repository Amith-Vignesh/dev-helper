const devHelper = require('./dist/index.js');


// Try checking required environment variables
devHelper.env.checkEnv(['DB_HOST', 'DB_USER']);
