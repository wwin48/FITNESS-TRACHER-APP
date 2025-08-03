const prisma = require('../config/db')
const bcrypt  = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.authLogin = async(req, res) => {
    const { email, password } = req.body
    try {
        const user = await prisma.user.findFirst({
            where: {email}
        })
        if (!user) return res.status(400).json({ message: 'User not found' })

        const IsPasswordMatch = await bcrypt.compare(password, user.password)
        if(!IsPasswordMatch) return res.status(400).json({ message: 'Invalid credentials' })

        const payload = {
            id: user.id,
            email: user.email,
        }

        const token = jwt.sign(payload, process.env.SECRET, {expiresIn: '1d'})
        
        res.json({ message: 'Login success', token })
    } catch (err) {
        res.status(500).json({ message: 'Login error', error: err.message })
    }
}

exports.authRegister = async(req, res) => {
    const { email, password } = req.body
    try {
        if(!email) return res.json({ message: "Enter your email" })
        if(!password) return res.json({ message: "Enter your password" })

        const hadEmail = await prisma.user.findFirst({
            where: {email}
        })
        if(hadEmail) return res.status(400).json({ message: "Email already exits!!" })

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword
            }
        })
        res.json({ message: 'Register success', user: { id: user.id, email: user.email } })
    } catch (err) {
        res.status(500).json({ message: 'Login error', error: err.message })
    }
}