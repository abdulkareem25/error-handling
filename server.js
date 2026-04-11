import app from './src/app.js'
import './src/config/env.js';

const port = process.env.PORT;

app.listen(port, () => {
  console.log("Server is running on port: "+ port);
});