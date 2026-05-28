const express = require("express");

const mysql = require("mysql2");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

/* MYSQL CONNECTION */

const db = mysql.createConnection({

  host: "localhost",

  user: "root",

  password: "Solgy@2006",

  database: "shecanfoundation"

});

/* CONNECT DATABASE */

db.connect((err) => {

  if (err) {

    console.log("Database Connection Failed");

    console.log(err);

  } else {

    console.log("MySQL Connected Successfully");

  }

});

/* CONTACT FORM API */

app.post("/contact", (req, res) => {

  const { name, email, message } = req.body;

  const sql =
    "INSERT INTO contacts (name,email,message) VALUES (?,?,?)";

  db.query(
    sql,
    [name, email, message],
    (err, result) => {

      if (err) {

        console.log(err);

        res.status(500).json({
          success: false
        });

      } else {

        res.json({
          success: true,
          message: "Contact Saved"
        });

      }

    }
  );

});

/* VOLUNTEER API */

app.post("/volunteer", (req, res) => {

  const { name, email, phone } = req.body;

  const sql =
    "INSERT INTO volunteers (name,email,phone) VALUES (?,?,?)";

  db.query(
    sql,
    [name, email, phone],
    (err, result) => {

      if (err) {

        console.log(err);

        res.status(500).json({
          success: false
        });

      } else {

        res.json({
          success: true,
          message: "Volunteer Registered"
        });

      }

    }
  );

});

/* GET CONTACTS */

app.get("/contacts", (req, res) => {

  const sql = "SELECT * FROM contacts ORDER BY id DESC";

  db.query(sql, (err, result) => {

    if (err) {

      console.log(err);

      res.status(500).json(err);

    } else {

      res.json(result);

    }

  });

});

/* GET VOLUNTEERS */

app.get("/volunteers", (req, res) => {

  const sql = "SELECT * FROM volunteers ORDER BY id DESC";

  db.query(sql, (err, result) => {

    if (err) {

      console.log(err);

      res.status(500).json(err);

    } else {

      res.json(result);

    }

  });

});

/* SERVER */

app.listen(5000, () => {

  console.log("Server Running on Port 5000");

});