import express from "express";

const app = express();

app.use(express.json());

let DataUser = [
    {id:1,borrow:false, name: "Bane"},
    {id:2,borrow:false, name: "Radit"},
    {id:3,borrow:false, name: "Bagus"},
    {id:4,borrow:false, name: "Rajan"},
    {id:5,borrow:false, name: "Rapael"},
];

let DataBuku = [
    { bookId: 1, available: true, lesson: "Matematika" },
    { bookId: 2, available: true, lesson: "teori adaptasi sejarah" },
    { bookId: 3, available: true, lesson: "Adaptasi hewan laut" },
];

app.get("/user/:id", (req, res) => {
    const {id} = req.params;
    const userID = DataUser.find((item) => item.id == id);
    console.log(userID);
    if (!userID) {
        return res.status(404).json({ msg: "User not found" });
    }
    res.status(200).json({msg:"success", data: userID});
});

app.get("/book/:bookId", (req, res) => {
    const {bookId} = req.params;
    const bookID = DataBuku.find((item) => item.bookId == bookId);
    console.log(bookID);
    if (!bookID) {
        return res.status(404).json({ msg: "Book not found" });
    }
    res.status(200).json({msg:"success", data: bookID});
});

app.get("/user/:id/book/:bookId", (req,res) => {
    const {id, bookId} = req.params;
    const userID = DataUser.find((item) => item.id == id);
    const bookID = DataBuku.find((item) => item.bookId == bookId);
    if (!userID || !bookID) {
        return res.status(404).json({ msg: "User or Book not found" });
    }
    res.status(200).json({msg:"success", data: userID, book: bookID});
});

app.post("/user",(req,res)=>{
    const { name } = req.body;
    const newUser = {id:DataUser.length+1,borrow:false,name:name};
    DataUser.push(newUser);
    res.status(201).send(newUser);
});

app.post("/book",(req,res)=>{
    const { lesson } = req.body;
    const newBook = {bookId:DataBuku.length+1,available:true,lesson:lesson}; // Fixed typo: avaible -> available
    DataBuku.push(newBook);
    res.status(201).send(newBook);
});

app.get("/user",(req,res)=>{
    res.send(DataUser);
});

app.get("/book",(req,res)=>{
    res.send(DataBuku);
});

app.put("/user/:id", (req, res) => {
    const { id } = req.params;
    const { name, borrow } = req.body;
    const userIndex = DataUser.findIndex(item => item.id == id);

    if (userIndex === -1) {
        return res.status(404).json({ msg: "User not found" });
    }
    if (name !== undefined) {
        DataUser[userIndex].name = name;
    }
    if (borrow !== undefined) {
        DataUser[userIndex].borrow = borrow;
    }

    res.status(200).json({ msg: "User updated successfully", data: DataUser[userIndex] });
});

app.put("/book/:bookId", (req, res) => {
    const { bookId } = req.params;
    const { lesson, available } = req.body;
    const bookIndex = DataBuku.findIndex(item => item.bookId == bookId);

    if (bookIndex === -1) {
        return res.status(404).json({ msg: "Book not found" });
    }
    if (lesson !== undefined) {
        DataBuku[bookIndex].lesson = lesson;
    }
    if (available !== undefined) {
        DataBuku[bookIndex].available = available;
    }

    res.status(200).json({ msg: "Book updated successfully", data: DataBuku[bookIndex] });
});

app.delete("/user/:id", (req, res) => {
    const { id } = req.params;
    const userIndex = DataUser.findIndex(item => item.id == id);

    if (userIndex === -1) {
        return res.status(404).json({ msg: "User not found" });
    }

    const deletedUser = DataUser.splice(userIndex, 1)[0];
    res.status(200).json({ msg: "User deleted successfully", data: deletedUser });
});

app.listen(5500, () => {
    console.log("SERVER RUNNING ON http://localhost:5500");
});

