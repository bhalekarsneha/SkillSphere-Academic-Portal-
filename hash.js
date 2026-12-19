import bcrypt from 'bcrypt';

bcrypt.hash("12345", 10, (err, hash) => {
  console.log(hash);
});
