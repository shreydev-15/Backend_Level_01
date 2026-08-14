require('dotenv').config();
const app = require('./src/app');
const PORT = process.env.PORT || 7002;
const connectDB = require('./src/db/db');


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

connectDB();