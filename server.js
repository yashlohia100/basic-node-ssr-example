import express from 'express';

const app = express();

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.status(200).send('<h1>Hello from the server!</h1>');
});

app.get('/user', (req, res) => {
  const user = { name: 'Jack', role: 'Developer' };
  res.render('index', { title: 'User info', user });
});

const port = 8000;

app.listen(port, () => {
  console.log(`Server is listening on port ${port}...`);
});
