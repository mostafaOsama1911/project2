const cors = require("cors");
const mysql2 = require("mysql2");
const express = require("express");

const app = express();
const port = 3000;

const db = mysql2.createConnection({
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: 'users'
});

db.connect((error) => {
    if (error) {
        console.log("Fail to connect on DB 🤦‍♂️");
    } else {
        console.log("Connect on DB 😎");
    }
});

app.use(cors(), express.json());

app.post("/auth/signup", (req, res, next) => {
    console.log(req.body);

    const { username, email, password, DOB } = req.body;
    console.log({ username, email, password, DOB });

    if (!username || !email || !password || !DOB) {
        return res.status(400).json({ message: "Missing required fields" });
    }

    const sqlQuery = `SELECT * FROM USERS WHERE u_email=?`;
    
    db.execute(sqlQuery, [email], (error, result, fields) => {
        if (error) {
            return res.status(500).json({ message: "Query error", error });
        }

        if (result?.length) {
            return res.status(409).json({ message: "Email exists" });
        }


        const insertQuery = `
            INSERT INTO USERS 
            (u_first_name, u_middle_name, u_last_name, u_email, u_password, u_DOB)
            VALUES (?, ?, ?, ?, ?, ?)
        `;


        db.execute(insertQuery, [...username.split(" "),email, password, DOB],
            (error, result, fields) => {
                if (error) {
                    return res.status(500).json({ message: "Query error", error });
                }
                return result.affectedRows
                    ? res.status(201).json({ message: "Done", result })
                    : res.status(400).json({ message: "Fail to signup please try again later" });
            }
        );
    });
});


app.post("/auth/login", (req, res, next) => {
    const { email, password } = req.body;

    const sqlQuery = `SELECT * FROM USERS WHERE u_email=? AND u_password=?`;
    db.execute(sqlQuery, [email, password], (error, result, fields) => {
        if (error) {
            return res.status(500).json({ message: "Query error", error });
        }

        console.log({ result });

        if (!result?.length) {
            return res.status(404).json({ message: "Invalid login credentials" });
        }
        return res.status(200).json({ message: "Done", data: { user: result[0] } });
    });
});

app.listen(port, () => console.log(`Example app listening on port ${port}`));