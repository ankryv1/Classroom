const express = require("express");
const router = express.Router();

router.get("/" ,(req, res) => {
    res.send("This is Posts page");
});

module.exports = router;