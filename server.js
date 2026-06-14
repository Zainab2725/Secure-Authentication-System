const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const app = express()
const JWT_SECRET = "Zainab"

app.use(express.json())

const userDatabase = []

// SIGNUP ROUTE
app.post('/signup', async(req, res)=>{
    try {
        const {email,password} = req.body

        const saltRounds = 10
        const hashedPassword = await bcrypt.hash(password, saltRounds)

        const newUser = {
            email: email,
            password: hashedPassword
        }

        userDatabase.push(newUser)

        console.log(newUser)
        res.status(201).send("User registered successfully")
    } catch (error) {
        res.status(500).send("Something is wrong")
    }
});

// LOGIN ROUTE
app.post('/login', async(req, res)=>{
    try {
        const {email,password}= req.body

        const user = userDatabase.find(u=> u.email == email)

        if(!user) {
            return res.status(400).send("Invalid email")
        }

        const isPasswordValid = await bcrypt.compare(password,user.password)

        if(!isPasswordValid){
            return res.status(400).send("Email or Password is invalid")
        }

        const token = jwt.sign({email:user.email},JWT_SECRET,{expiresIn:'1h'})

        res.status(200).json({
            message: "Logged in successfully",
            token : token
        })
    } catch (error) {
        res.status(500).send("Something went wrong")
    }
})

// MiddleWare 
function verifyToken(req,res,next){
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if(!token){
        return res.status(401).send("Access Denied!")
    }

    try {
        const verified = jwt.verify(token,JWT_SECRET);
        req.user = verified
        next()
    } catch (error) {
        res.status(403).send("Invalid Token!")
    }
}

// Dashboard Route
app.get('/dashboard',verifyToken,(req,res)=>{
    res.send(`Welcome in Dashboard! Your verified email is ${req.user.email}`)
});

app.get('/profile',verifyToken,(req,res)=>{
    res.send("Profile Setting")
});

app.listen(3000, () => console.log("Server is running on port 3000"))