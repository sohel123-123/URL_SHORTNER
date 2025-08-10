const express = require('express');
const {HandleMongoConncet} = require('./connect')
const router = require('./router/url');
const staticRouter = require('./router/staticRoute')
const path = require('path');
HandleMongoConncet('mongodb://127.0.0.1:27017/yt')
const userRoute = require('./router/user')

const cookieParser = require('cookie-parser');
const { restrictToLoggedinUserOnly } = require('./middleware/auth');


const app = express()
const PORT = 8001;
app.use(cookieParser());
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.set("view engine","ejs")
app.set('views','./views')

app.use('/url',restrictToLoggedinUserOnly,router)
app.use('/',staticRouter)
app.use('/user',userRoute)

app.listen(PORT,()=>console.log("app is listening on the port",PORT))