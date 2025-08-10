const {getUser} = require('../service/auth')

function restrictToLoggedinUserOnly(req,res,next) {
    const userId = req.cookies.uid;
    console.log(userId)
    if(!userId) return res.redirect('/login');
    const user = getUser(userId)
console.log("user",user)
    if(!user) return res.redirect('/login');

    req.user = user;
    next();
}

module.exports = {
    restrictToLoggedinUserOnly,
}