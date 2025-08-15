import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './conflig/mongodb.js';
import connectCloudinary from './conflig/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';

// App Config
const app = express();
const port = process.env.PORT || 4000;
connectDB()
connectCloudinary()

// Middleware
app.use(express.json());
app.use(cors());

// api endpoints
app.use('/api/user', userRouter);
app.use('/api/products', productRouter);

app.get('/', (req, res) => {
  res.send('Welcome to the API');
});

app.listen(port, () =>  console.log('Server is running on PORT : ' + port));