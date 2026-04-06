const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/library', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('SUCCESS_MONGO_CONNECTED');
  process.exit(0);
}).catch(err => {
  console.error('FAILED_MONGO_CONNECTION:', err.message);
  process.exit(1);
});
