const prompt = require('prompt-sync')();
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// Define Customer schema and model
const customerSchema = new mongoose.Schema({
  name: { type: String },
  age: { type: Number },
});
const Customer = mongoose.model('Customer', customerSchema);

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB', err));

const username = prompt('What is your name? ');
console.log(`Hello ${username}!`);

const menu = `
Welcome to the CRM

What would you like to do?

1. Create a customer
2. View all customers
3. Update a customer
4. Delete a customer
5. quit
`;

const chooseAnAction = prompt(menu);
console.log(`Number of action to run: ${chooseAnAction}`);

if (chooseAnAction === '3') {
  const updateCustomerMenu = `
  Below is a list of customers: 

  id: 658226acdcbecfe9b99d5421 --  Name: Matt, Age: 43
  id: 65825d1ead6cd90c5c430e24 --  Name: Vivienne, Age: 6
  `;
  console.log(updateCustomerMenu);

  const customerId = prompt('Copy and paste the id of the customer you would like to update here: ');
  const newName = prompt('What is the customer\'s new name? ');
  const newAge = prompt('What is the customer\'s new age? ');

  console.log(`Updating customer with new id ${customerId}`);
  console.log(`New name: ${newName}`);
  console.log(`New age: ${newAge}`);

  // Update the customer in the database
  Customer.findByIdAndUpdate(customerId, { name: newName, age: newAge }, { new: true })
    .then(updatedCustomer => {
      console.log('Customer updated:', updatedCustomer);

      // Fetch and display the updated list of customers
      Customer.find()
        .then(customers => {
          console.log('Updated list of customers:');
          customers.forEach(customer => {
            console.log(`id: ${customer._id} -- Name: ${customer.name}, Age: ${customer.age}`);
          });
        })
        .catch(err => console.error('Error fetching customers:', err));
    })
    .catch(err => console.error('Error updating customer:', err));
}


const nextAction = `
What would you like to do?

  1. Create a customer
  2. View all customers
  3. Update a customer
  4. Delete a customer
  5. Quit
`
console.log(`Number of action to run: ${chooseAnAction}`);
const updatedCustomers = 
