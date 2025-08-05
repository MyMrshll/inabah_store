const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bodyParser = require('body-parser');
require('dotenv').config();
const errorHandler = require('./middlewares/handleError')
const morgam = require('morgan')
const cookieParser = require('cookie-parser')
const app = express();

const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 100 // limit setiap IP
});

// Middleware
app.use(limiter);
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgam('combined'))
app.use(cookieParser())
// Routes
const routes = require('./routes');
app.use('/api', routes);

app.use((req, res, next) => {
  res.status(404).send("<center><h1>404 Not Found<h1></center>");
});

app.use(errorHandler)

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
