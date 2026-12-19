import express from 'express'
import con from '../utlis/db.js'
import jwt from 'jsonwebtoken'

const router = express.Router()

// ================= ADMIN LOGIN =================
router.post('/adminlogin', (req, res) => {
    const sql = "SELECT * FROM admin WHERE email = ?"

    con.query(sql, [req.body.email], (err, result) => {
        if (err) return res.json({ loginStatus: false, Error: err })

        if (result.length > 0) {
            // simple login (no bcrypt needed now)
            if (req.body.password === result[0].password) {
                const token = jwt.sign(
                    { role: "admin", email: result[0].email },
                    "jwt_secret_key",
                    { expiresIn: "1d" }
                )
                res.cookie("token", token)
                return res.json({ loginStatus: true })
            } else {
                return res.json({ loginStatus: false, Error: "Wrong password" })
            }
        } else {
            return res.json({ loginStatus: false, Error: "Email not found" })
        }
    })
})


// ================= ADD STUDENT =================
router.post('/add_employe', (req, res) => {
    const sql = `INSERT INTO students 
    (name, email, mobile_no, address, department, course_name, fees, join_date) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`

    const values = [
        req.body.name,
        req.body.email,
        req.body.mobile_no,
        req.body.address,
        req.body.department,
        req.body.course_name,
        req.body.fees,
        req.body.join_date
    ]

    con.query(sql, values, (err, result) => {
        if (err) {
            console.log("MYSQL ERROR 👉", err)
            return res.json({ Status: false, Error: err })
        }
        return res.json({ Status: true })
    })
})


// ================= GET ALL STUDENTS =================
router.get('/employe', (req, res) =>{
    const sql = "SELECT * FROM students"
    con.query(sql,(err, result) => {
        if (err) return res.json({Status: false, Error:"Query Error"})
       return res.json({Status:true, Result: result})    
    })
})


// ================= GET STUDENT BY ID =================
router.get('/employe/:id', (req, res) =>{
    const id = req.params.id;
    const sql = "SELECT * FROM students WHERE id = ?";
    con.query(sql,[id],(err, result) => {
        if (err) return res.json({Status: false, Error:"Query Error"})
       return res.json({Status:true, Result: result})    
    })
})


// ================= UPDATE STUDENT =================
router.put('/edit_employee/:id', (req, res) => {
    const id = req.params.id;

    const sql = `UPDATE students SET 
    name=?, email=?, mobile_no=?, address=?, 
    department=?, course_name=?, fees=?, join_date=? 
    WHERE id=?`

    const values = [
        req.body.name,
        req.body.email,
        req.body.mobile_no,
        req.body.address,
        req.body.department,
        req.body.course_name,
        req.body.fees,
        req.body.join_date
    ]

    con.query(sql,[...values, id],(err, result) => {
        if (err) return res.json({Status: false, Error:"Query Error"+err})
       return res.json({Status:true})    
    })
})


// ================= DELETE STUDENT =================
router.delete('/delete_employe/:id',(req,res)=>{
    const id = req.params.id;
    const sql ="DELETE FROM students WHERE id = ?"
    con.query(sql,[id],(err,result)=>{
        if (err) return res.json({Status: false, Error:"Query Error"+err})
       return res.json({Status:true}) 
    })  
})


// ================= DASHBOARD =================

// total admins
router.get('/admin_count', (req,res) => {
    const sql = "SELECT count(id) as admin FROM admin";
    con.query(sql,(err,result)=>{
        if (err) return res.json({Status: false, Error:"Query Error"+err})
        return res.json({Status:true, Result: result}) 
    }) 
})

// total students
router.get('/employee_count', (req,res) => {
    const sql = "SELECT count(id) as student FROM students";
    con.query(sql,(err,result)=>{
        if (err) return res.json({Status: false, Error:"Query Error"+err})
        return res.json({Status:true, Result: result}) 
    }) 
})

// total fees
router.get('/salary_count', (req,res) => {
    const sql = "SELECT sum(fees) as fees FROM students";
    con.query(sql,(err,result)=>{
        if (err) return res.json({Status: false, Error:"Query Error"+err})
        return res.json({Status:true, Result: result}) 
    }) 
})


// ================= LOGOUT =================
router.get('/logout', (req, res) =>{
    res.clearCookie('token')
    return res.json({Status: true})
})

export { router as adminRouter }