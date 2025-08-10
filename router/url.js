const express = require('express');
const router = express.Router()
const {handleGetshortUrl,handleRedirectUrl,handleAnalytics} = require('../controller/url')

router.post("/",handleGetshortUrl)
router.get('/:shortId',handleRedirectUrl)
router.get('/ana/:shortId',handleAnalytics)
module.exports = router;