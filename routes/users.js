const express = require('express');
const { users } = require('../data/users.json');
const {books} = require("../data/books.json");

const router = express.Router();


/**
 * Route:/users
 * Method:GET
 * Description:To get a specific user by ID
 * Access:Public
 * parameters:none
 */
router.get("/users",(req,res)=>{
    res.status(200).json({
        success:true,
        data:users
    })
})

/**
 * Route:/users/:id
 * Method:GET
 * Description:To get a specific user by ID
 * Access:Public
 * parameters:id
 */
router.get("/users/:id",(req,res)=>{
    const {id}=req.params;
    const user=users.find((each)=>each.id===id);
    if(!user){
        return res.status(404).json({
            success:false,
            message:"User not found"
        })
    }
    res.status(200).json({
        success:true,
        data:user
    })
})

/**
 * Route:/users/
 * Method:POST
 * Description:create/Register a new user
 * Access:Public
 * parameters:none
 */
router.post("/users",(req,res)=>{
    //req.body should contain all the details of the user that we want to create
    const {id,name,email,surname,subscriptionType,subscriptionDate}=req.body;
    //check if all the required fields are present
    if(!id || !name || !email || !surname || !subscriptionType || !subscriptionDate){
        return res.status(400).json({
            success:false,
            message:"All fields are required"
        })
    }
    //check if the user already exists
    const user=users.find((each)=>each.id===id);
    if(user){
        return res.status(409).json({
            success:false,
            message:`User already exists with id:${id}`
        })
    }
    //if all checks are passed then we can create the user
    users.push({id,name,email,surname,subscriptionType,subscriptionDate});
    res.status(201).json({
        success:true,
        message:"User created successfully"
    })
})

/**
 * Route:/users/:id
 * Method:PUT
 * Description:update the details of a user by ID
 * Access:Public
 * parameters:id 
 * 
 */
router.put("/users/:id",(req,res)=>{
    const {id}=req.params;
    const {data}=req.body;

    //check if the user exists
    const user=users.find((each)=>each.id===id);
    if(!user){
        return res.status(404).json({
            success:false,
            message:`User not found for id:${id}`
        })
    }
    //Object.assign(user,data);
    const updatedUser=users.map((each)=>{
        if(each.id===id){
            return {...each,...data};
        }
        return each;
    });
    res.status(200).json({
        success:true,
        message:"User updated successfully"
    })
})

/**
 * Route:/users/:id
 * Method:DELETE
 * Description:Delete the user by their ID
 * Access:Public
 * parameters:id 
 * 
 */
router.delete("/users/:id",(req,res)=>{
    const {id}=req.params;  
    //check if the user exists
    const user=users.find((each)=>each.id===id);
    if(!user){
        return res.status(404).json({
            success:false,
            message:`User not found for id:${id}`
        })
    }
    //if user exists,filter out the user from the users array
    
    const updatedusers=users.filter((each)=>each.id!==id);

    //2nd method to delete the user from the users array
    const index=users.findIndex((each)=>each.id===id);
    users.splice(index,1);
    res.status(200).json({
        success:true,
        message:"User deleted successfully"
    })
})


// app.all('*',(req,res)=>{
//     res.status(500).json({
//         message:"Not Built Yet"
//     })
// })

module.exports=router;

