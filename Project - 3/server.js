require('dotenv').config();
const connectDB = require('./src/db/db')
const app = require('./src/app');
const PORT = process.env.PORT || 5000


app.listen(PORT, ()=>{
    console.log(`App is running on port ${PORT}`)

})

connectDB();
