const { nanoid } = require('nanoid')
const URl = require('../model/url')
const mongoose = require('mongoose');
const shortid = require('shortid');


async function handleGetshortUrl(req, res) {
    const sessionId = req.cookies.uid
    if(!sessionId) return res.render('login')
    const body = req.body;
    const shortID = nanoid(8);
    if (!body.url) return res.json({ error: "url required" }).status(404)

    await URl.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
        createdBy:req.user._id
    })
    const allUrls = await URl.find({createdBy:req.user._id});
    res.render('home', {
        id: shortID,
        url: allUrls,
    })
    // res.json({ shortId: shortID })

}

async function handleRedirectUrl(req, res) {
    const shortId = req.params.shortId;
    console.log("shortId", shortId)
    const result = await URl.findOneAndUpdate({ shortId }, {
        $push: {
            visitHistory: {
                timestamp: Date.now()
            }
        }
    })
    console.log("result", result)
    res.redirect(result.redirectURL)
}

async function handleAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URl.findOne({ shortId });
    res.json({
        visitCount: result.visitHistory.length,
        analytics: result.visitHistory
    })
    console.log(result)
}

module.exports = { handleGetshortUrl, handleRedirectUrl, handleAnalytics }