// const express = require("express");
// const cors = require("cors");

// const banks = require("./data/banks");    // Imports the bank data from the data/banks.js file.

// const app = express();

// app.use(cors());        // Enables frontend-backend communication
// app.use(express.json());    //Allows backend to read JSON data.

// app.get("/api/banks", (req, res) => {         // Creates smaller bank list.
//   const bankList = banks.map((bank) => ({
//     id: bank.id,
//     name: bank.name
//   }));

//   res.json(bankList);     // Frontend ला JSON data send करतो.
// });

// app.get("/api/banks/:id", (req, res) => {         // Dynamic API route. :id means dynamic parameter.
//   const bankId = Number(req.params.id);           // Gets ID from URL. Converts it to a number because URL parameters are strings by default.

//   const bank = banks.find((item) => item.id === bankId);    // Finds the bank in the banks array that matches the provided ID. If no match is found, it returns undefined.

//   if (!bank) {    // If no bank is found with the provided ID, it sends a 404 Not Found response with a JSON message.
//     return res.status(404).json({   // Sets the HTTP status code to 404 (Not Found) and sends a JSON response with a message indicating that the bank was not found. 
//       message: "Bank not found"
//     });
//   }

//   res.json(bank);    // If a bank is found, it sends the bank details as a JSON response to the frontend.
// });

// const PORT = 5000;    // Defines the port number on which the server will listen for incoming requests. In this case, it's set to 5000.

// app.listen(PORT, () => {   // Starts the server and listens on the specified port. When the server is successfully running, it logs a message to the console indicating that the server is running and on which port.
//   console.log(`Server running on port ${PORT}`);  // Starts the server and listens on the specified port. When the server is successfully running, it logs a message to the console indicating that the server is running and on which port.
// });



// Data base in backend/db.js xamapp file मध्ये MySQL database connection setup केला आहे. MySQL2 library वापरून connection create केला आहे. Database connection details (host, user, password, database name) provide केले आहेत. Connection successful झाल्यास "MySQL Connected" message console वर print होईल, अन्यथा "Database connection failed" message print होईल. Finally, the connection object is exported for use in other parts of the application.

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is working");
});

app.get("/api/banks", (req, res) => {
  const sql = "SELECT id, name, branch, ifsc FROM banks";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Database error", error: err });
    }

    res.json(result);
  });
});

app.get("/api/banks/:bankId/users", (req, res) => {
  const sql = `
    SELECT 
      id,
      user_code,
      full_name,
      account_type,
      balance
    FROM users
    WHERE bank_id = ?
  `;

  db.query(sql, [req.params.bankId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Database error", error: err });
    }

    res.json(result);
  });
});

app.get("/api/users/:userId", (req, res) => {
  const userSql = `
    SELECT 
      users.*,
      banks.name AS bank_name,
      banks.branch,
      banks.ifsc
    FROM users
    JOIN banks ON users.bank_id = banks.id
    WHERE users.id = ?
  `;

  const transactionSql = `
    SELECT 
      id,
      type,
      amount,
      description,
      transaction_date
    FROM transactions
    WHERE user_id = ?
    ORDER BY transaction_date DESC
  `;

  db.query(userSql, [req.params.userId], (err, userResult) => {
    if (err) {
      return res.status(500).json({ message: "Database error", error: err });
    }

    if (userResult.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    db.query(transactionSql, [req.params.userId], (err, transactionResult) => {
      if (err) {
        return res.status(500).json({ message: "Database error", error: err });
      }

      res.json({
        user: userResult[0],
        transactions: transactionResult
      });
    });
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});