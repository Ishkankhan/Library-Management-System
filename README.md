# Library-Management-System

    This is a library management ApI Backend for the management of users and the books

#Routes and the Endpoints

## /users
Get:Get all the liswt of users in the system
POST:Create/Register a new user

## /users/{id}
Get:Get a user by their ID
PUT:Updating a user by their ID
DELETE:Deleting a user by their ID(check if the user still has an issued book) && (is there any fine/penalty to be collected)

## /users/subscription-details/{id}
GET:Get a user subscription details by their ID
    >>Date of subscription
    >>Valid till?
    >>Fine if any?


## /books
GET:Get all the books in the system
POST:Add a new book to the system

## /books/{id}
GET:Get a book by its ID
PUT:Update a book by its ID
DELETE:Delete a book by its ID

## /books/issued
GET:GET all the issued books

## /books/issued/withFine
GET:Get all issued books with their amount

### subscription Types
   >>Basic (3 months)
   >>standard(6 months)
   >>Premium(12 months)

>>If a user missed the renewal date,then user should be collected with $100
>>If a user misses his subsccription,then user is expected to pay $100
>>If a user misses both renewal & subscription,then the collected amount should be $200   

## commands:
npm init
npm i express
npm i nodemon --save-dev

npm run dev

To restore node module and package-lock.json --> npm i/npm install

