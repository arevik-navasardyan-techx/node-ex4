const { Client } = require("pg");

const connection = new Client({
  host: "localhost",
  user: "postgres",
  port: 5432,
  password: "123456789",
  database: "hotel_bd",
});

connection.connect().then(() => console.log("Connected!"));

module.exports = {
  query: (text, params) => connection.query(text, params),
};
