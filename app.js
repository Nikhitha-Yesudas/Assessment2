// const express=require('express')
// const app=express()
// const port=8000

// app.use(express.json())
// app.use(express.json({extended:true}))

// const basicRoutes=require('./backend_image/basicRoutes')
// app.listen(port,()=>{
//     console.log(`The app is listening at ${port}`)
// })
const express=require('express')
const app=express()
const port=8000;

app.use(express.json())
app.use(express.urlencoded({extended:true}))

const basicRoutes=require('./backend_image/basicRoutes')
app.use('/basic',basicRoutes)

app.listen(port,()=>{
    console.log(`The app is listening at ${port}`)
})