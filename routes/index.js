var express = require('express');
var router = express.Router();
/* GET home page. */
router.get('/', async function (req, res, next) {
	res.send("main page");
});

router.get('/message', async function (req, res, next) {
	res.status(200).json({ message: 'Hello Welcome to Render' });
});

router.get('/about', async function (req, res, next) {
	res.status(200).json({ message: "Hello! Im alex and this is one of my last subject before my semester assignment!"});
});

router.get('/random-number', async function (req, res, next) {

    function getRandomInt(min, max) {
        min = Math.ceil(min); 
        max = Math.floor(max); 
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    const randomNum = getRandomInt(1, 10);
	res.status(200).json({ message: 'Your number is: ', randomNum });
});

module.exports = router;
