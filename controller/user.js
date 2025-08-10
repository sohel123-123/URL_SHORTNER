const User = require('../model/user');
const { v4: uuidv4 } = require('uuid');
const sessionId = uuidv4(); // Generates a unique ID
const {setUser} = require('../service/auth')

async function handleUserSignup(req,res) {
    const{name,email,password} = req.body;
    if(!name&&!email&&!password) return console.log("all fild is required")
    await User.create({
        name:name,
        email:email,
        password:password,
    })

    res.render('home')
}

async function handleUserLogin(req,res) {
     const{email,password} = req.body;
   const user =  await User.findOne({email,password});
   if(!user) return res.render('login')
    setUser(sessionId,user)
    res.cookie('uid',sessionId)

res.render('home')
}

module.exports = {
    handleUserSignup,
    handleUserLogin,

}