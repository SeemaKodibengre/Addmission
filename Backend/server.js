const express=require('express');
const connectDB=require('./config/database');
const programRouter=require('./routes/programRoute');

require("dotenv").config();
connectDB();
const app=express();
app.use(express.json());


app.use('/',programRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});