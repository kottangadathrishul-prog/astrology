const express = require("express");
const multer = require("multer");
const cors = require("cors");

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });

let bookings = [];

app.post("/book", upload.single("screenshot"), (req, res) => {

    const booking = {
        name: req.body.name,
        dob: req.body.dob,
        gender: req.body.gender,
        phone: req.body.phone,
        service: req.body.service,
        screenshot: req.file.filename
    };

    bookings.push(booking);

    res.json({
        message: "✅ Booking confirmed successfully"
    });
});

app.get("/bookings", (req, res) => {
    res.json(bookings);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});