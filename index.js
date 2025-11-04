const experss = require('express')
const app = experss()

const port = 2256

app.listen(port , ()=>{
     console.log('running my surver 2256');
     
})


app.get('/team' , (req , res)=>{
     res.send('hello dounia')
})
