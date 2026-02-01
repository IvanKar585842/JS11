const bankAccount = {
  ownerName: 'Alex',
  accountNumber: '123456789',
  balance: 1000,

  deposit(amount) {
    this.balance += amount;
    alert(`Balance after deposit: ${this.balance}`);
  },

  withdraw(amount) {
    if (amount > this.balance) {
      alert('Not enough money on the account');
    } else {
      this.balance -= amount;
      alert(`Balance after withdrawal: ${this.balance}`);
    }
  },
};

const action = confirm('Do you want to deposit money?\nOK — deposit\nCancel — withdraw');

const amount = Number(prompt('Enter amount'));

if (action) {
  bankAccount.deposit(amount);
} else {
  bankAccount.withdraw(amount);
}


const weather = {
  temperature: 0,
  humidity: 60,
  windSpeed: 10,

  isBelowZero() {
    return this.temperature < 0;
  },
};

weather.temperature = Number(prompt('Enter temperature'));

if (weather.isBelowZero()) {
  console.log('Temperature is below 0°C');
} else {
  console.log('Temperature is 0°C or higher');
}


const user = {
  name: 'John',
  email: 'john@mail.com',
  password: '12345',

  login(inputEmail, inputPassword) {
    return this.email === inputEmail && this.password === inputPassword;
  },
};

const userEmail = prompt('Enter email');
const userPassword = prompt('Enter password');

if (user.login(userEmail, userPassword)) {
  console.log('Login successful');
} else {
  console.log('Wrong email or password');
}


const movie = {
  title: 'Inception',
  director: 'Christopher Nolan',
  year: 2010,
  rating: 8.8,

  isTopRated() {
    return this.rating > 8;
  },
};

console.log(movie.title);
console.log(movie.director);
console.log(movie.year);
console.log(movie.rating);

console.log('Top rated movie:', movie.isTopRated());