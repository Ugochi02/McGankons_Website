const express = require('express');
require('dotenv').config();
const sequelize = require('./database/database')
const PORT = process.env.PORT || 2007;
const userRouter = require('./routes/userRouter.js')
// const postRoutes = require('./routes/postRouter.js')

const app = express();
app.use(express.json());
app.use(userRouter);
// app.use(postRoutes);

const databaseConnection = async () => {
   try {
       await sequelize.authenticate();
       console.log('Connection has been established successfully.');
   } catch (error) {
       console.error('Unable to connect to the database:', error.message);
   } 
}

databaseConnection();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});