const express = require('express');
const cors = require('cors');
const { readdirSync } = require('fs');
const { errorHandler } = require('./middlewares/error')
const morgan = require('morgan')

const app = express();

app.use(cors());
app.use(morgan('dev'))
app.use(express.json());

readdirSync('./routes').map((route) => {
    app.use('/api', require(`./routes/${route}`));
})

app.use(errorHandler)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
