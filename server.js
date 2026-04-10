import app from './src/app.js'
import './src/config/env.js';


app.listen(process.env.PORT, () => {
  console.log("Server is running on port: "+ process.env.PORT);
});