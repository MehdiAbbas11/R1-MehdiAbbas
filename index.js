const express = require("express")
const app = express()
const port = 5620

app.use(express.json())

app.listen(port,()=>{
    console.log("It is runing",port)
})

let Accessories = [
    {
        id: 1,
        name: "Nothing Phone 3(a)",
        desc: "Unique transparent design with Glyph interface and smooth performance.",
        price: 138399
    },
    {
        id: 2,
        name: "Nothing Phone (2a)",
        desc: "Affordable innovation with a striking design and dual rear cameras.",
        price: 104999
    },
    {
        id: 3,
        name: "Samsung Galaxy S26 Ultra",
        desc: "Premium flagship with titanium build, AI features, and superior camera system.",
        price: 450000
    },
    {
        id: 4,
        name: "Samsung Galaxy A57 5G",
        desc: "Reliable mid-range 5G phone with a vibrant Super AMOLED display and long battery life.",
        price: 125000
    },
    {
        id: 5,
        name: "Samsung Galaxy A56 5G",
        desc: "Great value 5G device offering an excellent screen and capable everyday performance.",
        price: 115000
    },
    {
        id: 6,
        name: "Samsung Galaxy A36 5G",
        desc: "Budget-friendly 5G smartphone with a modern design and crisp display.",
        price: 95000
    },
    {
        id: 7,
        name: "Samsung Galaxy A26 5G",
        desc: "Entry-level 5G connectivity with essential features for daily use.",
        price: 75000
    },
    {
        id: 8,
        name: "Samsung Galaxy A17",
        desc: "Affordable everyday smartphone with a large battery and reliable basics.",
        price: 55000
    },
    {
        id: 9,
        name: "Redmi Note 13 Pro Plus 5G",
        desc: "Premium mid-ranger featuring a 200MP camera, curved display, and fast charging.",
        price: 139999
    },
    {
        id: 10,
        name: "Redmi Note 13 4G",
        desc: "Solid budget choice with a high-refresh-rate AMOLED screen and versatile cameras.",
        price: 69999
    },
    {
        id: 11,
        name: "Redmi 13C 128GB",
        desc: "Smooth entry-level phone with a 90Hz display and ample storage.",
        price: 33499
    },
    {
        id: 12,
        name: "Redmi A3 128GB",
        desc: "Stylish budget device with a premium halo design and clean Android experience.",
        price: 25499
    },
    {
        id: 13,
        name: "Redmi Note 14",
        desc: "Next-generation mid-range phone offering balanced specs and a sleek look.",
        price: 74999
    },
    {
        id: 14,
        name: "Honor X7c Smartphone 8GB-256GB RAM",
        desc: "High-capacity storage and RAM for seamless multitasking and media consumption.",
        price: 44999
    },
    {
        id: 15,
        name: "Honor X6c Smartphone",
        desc: "Affordable and stylish device aimed at budget-conscious consumers.",
        price: 29999
    },
    {
        id: 16,
        name: "Samsung Galaxy S24 Ultra",
        desc: "Top-tier flagship with Snapdragon 8 Gen 3, S Pen support, and 200MP main camera.",
        price: 399999
    },
    {
        id: 17,
        name: "Poco X6 Pro 5G",
        desc: "Performance-focused device ideal for gaming with a powerful processor.",
        price: 129999
    },
    {
        id: 18,
        name: "Infinix Note 40 Pro",
        desc: "Feature-packed mid-ranger with fast charging and a vibrant curved AMOLED screen.",
        price: 69999
    },
    {
        id: 19,
        name: "Tecno Camon 30 Premier",
        desc: "Camera-centric smartphone featuring an impressive imaging system and unique design.",
        price: 89999
    },
    {
        id: 20,
        name: "Realme 12 Pro Plus",
        desc: "Premium mid-range phone with a periscope telephoto lens and luxury watch-inspired design.",
        price: 109999
    }
];

app.get('/',(req,res)=>
{
   res.json({
    status:"Success",
    data:Accessories
   }) 
});

app.get('/User/:id',(req,res)=>{

let user = Accessories.find((e)=>e.id == req.params.id)
if(!user)
{
    res.json({message :"user not found"})
}
res.json({
    status:"Sucess",
    data:user
})

})

// app.post
app.post('/create-user', (req, res) => {
    console.log(req.body)
    Accessories.push(req.body)
    res.json({
        message: "post created",
        post: req.body
    })
})

//app.Update
app.put('/update-user/:id',(req, res)=>{
    console.log(req.params.id)
        let user = Accessories.find((e) => e.id == req.params.id)
    if (!user){
        res.json({message: "user not found"})
    }
    else{
        user.name=req.body.name
        res.json({message: "Update Successfully",data:user})
    }
})
//app.delete
app.delete('/delete-user/:id',(req, res) =>{
    console.log(req.params.log)
    let user = Accessories.filter((e) => e.id !=req.params.id)
    console.log(user)
    Accessories = user
    res.json({message: "Delete Successfully"})
})
