const express = require('express');
const { users } = require('../data/users.json');
const {v4:uuidv4} = require("uuid");
const router = express.Router();


/**
 * Route:/books
 * Method:GET
 * Description:To get a specific book in the syatem 
 * Access:Public
 * parameters:none
 */
router.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        data:books
    })
})

/**
 * Route:/books/:id
 * Method:GET
 * Description:To get a specific book by its ID 
 * Access:Public
 * parameters:id
 */
router.get("/:id",(req,res)=>{
    const {id}=req.params;
    const book=books.find((each)=>each.id===id);
    if(!book){
        return res.status(404).json({
            success:false,
            message:`Book not found for id:${id}`
        })
    }
    res.status(200).json({
        success:true,
        data:book
    })
})

/**
 * Route:/books/
 * Method:POST
 * Description:create/Register a new book in the system
 * Access:Public
 * parameters:none
 */
router.post("/",(req,res)=>{
    const {id,title,author,publicationDate}=req.body;
    if(!id || !title || !author || !publicationDate){
        return res.status(400).json({
            success:false,
            message:"All fields are required"
        })
    }
    //Add a new book to the books array
    books.push({
        id,
        title,
        author,
        publicationDate
    });
    // Additional logic for creating a new book can be added here
    res.status(201).json({
        success:true,
        message:"Book created successfully",
        data:{id,title,author,price,publicationDate}
    })
})

/**
 * Route:/books/:id 
 * Method:PUT
 * Description:Update an existing book in the system
 * Access:Public
 * parameters:id
 */
router.put("/:id", (req, res) => {
    const { id } = req.params;
    const { name, author, price, publicationDate } = req.body;

    // check if the book exists
    const bookIndex = books.find((each) => each.id === id);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found for id: ${id}`
        });
    }

    // Update the book details

    book.name = name || book.name;
    book.author = author || book.author;
    book.price = price || book.price;
    book.publicationDate = publicationDate || book.publicationDate;

    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: book  
    });    
});

/**
 * Route:/books/:id 
 * Method:DELETE
 * Description:Delete an existing book from the system
 * Access:Public
 * parameters:id
 */
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    // Find the book to delete
    const bookIndex = books.findIndex((each) => each.id === id);
    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Book not found for id: ${id}`
        });
    }

    // Remove the book from the array
    books.splice(bookIndex, 1);

    res.status(200).json({
        success: true,
        message: "Book deleted successfully"
    });
});

/**
 * Route:/books/issued
 * Method:GET
 * Description:To get all the issued books in the system
 * Access:Public
 * parameters:none
 * 
 */
router.get("/issued",(req,res)=>{
    const issuedBooks=books.filter((each)=>each.issued===true);
    res.status(200).json({
        success:true,
        data:issuedBooks
    });
});

/**
 * Route:/books/subscription/:id
 * Method:GET
 * Description:To get all the books based on the subscription type of the user
 * Access:Public
 * parameters:id
 *
 * 
/** */
router.get("/subscription/:id",(req,res)=>{
    const {id}=req.params;
    //find the user based on the id
    const user=users.find((each)=>each.id===id);
    if(!user){
        return res.status(404).json({
            success:false,
            message:`User not found for id: ${id}`
        });
    }

    //find the books based on the user's subscription type
    const books=user.subscriptionType==='premium' ? books.filter((each)=>each.premium===true) : books.filter((each)=>each.premium===false);

    res.status(200).json({
        success:true,
        data:books
    });
});


module.exports = router;