
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const app = express();
const route = express.Router();

const PORT = 3000;
const SECRET = "SMART_SECRET";

/* ================= MIDDLEWARE ================= */

app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173"]
}));
app.use(express.json());

/* ================= DATABASE ================= */

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "pharmacy",
  connectionLimit: 10
});

db.getConnection((err, connection) => {
  if (err) {
    console.log("❌ Database connection failed");
    console.log(err.message);
  } else {
    console.log("✅ Database connected");
    connection.release();
  }
});


route.get('/', (req, res)=>{
  res.send("welcome to our page");
});

/* ================= TOKEN VERIFY ================= */

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
  return res.status(401).json({ message: "Invalid token format" });
}

  const token = authHeader.split(" ")[1];

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({
        message: "Invalid token",
      });
    }

    req.user = decoded;

    next();
  });
}

/* ================================================= /
/ ================= REGISTER ====================== /
/ ================================================= */

route.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    
    if (!username || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const hash = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users(username,password) VALUES(?,?)",
      [username, hash],
      (err, result) => {
        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: "User registered successfully",
        });
      },
    );
  } catch (err) {
    res.status(500).json(err);
  }
});

/* ================================================= /
/ ================= LOGIN ========================= /
/ ================================================= */

route.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=?",
    [username],
    async (err, result) => {
      
      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const user = result[0];

      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(401).json({
          message: "Wrong password",
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          username: user.username,
        },
        SECRET,
        {
          expiresIn: "1h",
        },
      );

      res.json({
        token,
        user: {
          id: user.id,
          username: user.username,
        },
      });
    },
  );
});

/* ================================================= /
/ ================= USERS ========================= /
/ ================================================= */

route.get("/users", verifyToken, (req, res) => {
  db.query("SELECT id, username FROM users", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

/* ================================================= /
/ ================= DASHBOARD ===================== /
/ ================================================= */

route.get("/dashboard", verifyToken, (req, res) => {
  db.query(
    "SELECT id, username FROM users WHERE id=?",
    [req.user.id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        user: result[0],
      });
    },
  );
});

route.get("/stats", verifyToken, (req, res) => {
  db.query(
    `
    SELECT
      (SELECT COUNT(*) FROM medecine) AS totalMedicines,
      (SELECT COUNT(*) FROM medecine_stock_in) AS totalStockIn,
      (SELECT COUNT(*) FROM medecine_sales) AS totalSales,
      (SELECT IFNULL(SUM(totalPrice),0) FROM medecine_sales) AS totalRevenue
    `,
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result[0]);
    }
  );
});



/* ================================================= /
/ ============== PHARMACY SYSTEM ================ /
/ ================================================= */

/* ================= GET ALL MEDECINE ================= */

route.get("/medecine", verifyToken, (req, res) => {
  db.query("SELECT * FROM medecine ", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

/* ================= ADD PART ================= */

route.post("/medecine", verifyToken, (req, res) => {
  const { medecineName, category, quantity, buyingPrice, totalPrice } = req.body;

  if (!medecineName || !category || !quantity || !buyingPrice || !totalPrice ) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  db.query(
    "INSERT INTO medecine(medecineName,category,quantity,buyingPrice,totalPrice) VALUES(?,?,?,?,?)",
    [medecineName, category, quantity, buyingPrice,totalPrice],
    (err, result) => {
      if (err) {
        console.log(err);

        return res.status(500).json(err);
      }

      res.json({
        message: "medecine added successfully",
      });
    },
  );
});

/* ================= UPDATE PART ================= */

route.put("/medecine/:id", verifyToken, (req, res) => {
  const medecine_id = req.params.id;

  const { medecineName, category, quantity, buyingPrice, totalPrice } = req.body;

  db.query(
    "UPDATE medecine SET medecineName=?, category=?, quantity=?, buyingPrice=?, totalPrice=? WHERE medecine_id=?",
    [medecineName, category, quantity, buyingPrice, totalPrice, medecine_id],
    (err, result) => {
      
      if (err) {
        console.log(err);

        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Part not found",
        });
      }

      res.json({
        message: "medecine updated successfully",
      });
    },
  );
});

/* ================= DELETE PART ================= */

route.delete("/medecine/:id", verifyToken, (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM medecine_stock_in WHERE medecine_id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      db.query(
        "DELETE FROM medecine_sales WHERE medecine_id=?",
        [id],
        (err2) => {
          if (err2) return res.status(500).json(err2);

          db.query(
            "DELETE FROM medecine WHERE medecine_id=?",
            [id],
            (err3) => {
              if (err3) return res.status(500).json(err3);

              res.json({ message: "Deleted successfully" });
            }
          );
        }
      );
    }
  );
});


/* ================= STOCK IN ================= */

route.post("/stockin", verifyToken, (req, res) => {
  const {
  medecine_id,
  supplierName,
  stockDate,
  stockQuantinty
} = req.body;
 db.query(
  "INSERT INTO medecine_stock_in(medecine_id,supplierName,stockDate,stockQuantinty) VALUES(?,?,?,?)",
  [medecine_id, supplierName, stockDate, stockQuantinty],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      /* UPDATE MEDECINE QUANTITY */

   db.query(
  "UPDATE medecine SET quantity = quantity + ? WHERE medecine_id=?",
  [stockQuantinty, medecine_id],
        (err2, result2) => {

          if (err2) {
            return res.status(500).json(err2);
          }

          res.json({
            message: "Stock added successfully"
          });

        }
      );

    }
  );
});

/* ================= GET STOCK HISTORY ================= */

route.get("/stockin", verifyToken, (req, res) => {
  db.query(
    `SELECT 
      medecine_stock_in.*,
      medecine.medecineName
     FROM medecine_stock_in
     JOIN medecine
     ON medecine.medecine_id = medecine_stock_in.medecine_id`,
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});



/* ================= SALES ================= */

route.post("/sales", verifyToken, (req, res) => {

  const {
    medecine_id,
    sellingPrice,
    saleDate,
    soldQuantinty,
    totalPrice
  } = req.body;

  /* CHECK CURRENT STOCK */

  db.query(
    "SELECT quantity FROM medecine WHERE medecine_id=?",
    [medecine_id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Medicine not found"
        });
      }

      const currentQuantity = result[0].quantity;

      if (currentQuantity < soldQuantinty) {
        return res.status(400).json({
          message: "Not enough stock"
        });
      }

      /* INSERT SALE */

      db.query(
        "INSERT INTO medecine_sales(medecine_id,sellingPrice,saleDate,soldQuantinty,totalPrice) VALUES(?,?,?,?,?)",
        [
          medecine_id,
          sellingPrice,
          saleDate,
          soldQuantinty,
          totalPrice
        ],
        (err2, result2) => {

          if (err2) {
            return res.status(500).json(err2);
          }

          /* REDUCE STOCK */

          db.query(
            "UPDATE medecine SET quantity = quantity - ? WHERE medecine_id=?",
            [soldQuantinty, medecine_id],
            (err3, result3) => {

              if (err3) {
                return res.status(500).json(err3);
              }

              res.json({
                message: "Sale completed successfully"
              });

            }
          );

        }
      );

    }
  );

});

/* ================= GET SALES HISTORY ================= */

route.get("/sales", verifyToken, (req, res) => {
  db.query(
    `SELECT 
      medecine_sales.*,
      medecine.medecineName
     FROM medecine_sales
     JOIN medecine 
     ON medecine.medecine_id = medecine_sales.medecine_id
     ORDER BY sale_id DESC`,
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});
/* ================================================= /
/ ================= START SERVER ================== /
/ ================================================= */

app.use(route);

app.listen(PORT, () => {
 console.log(`🚀 Server running on port ${PORT}`);
});
