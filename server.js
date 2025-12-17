const express = require("express");
const app = express();
const user = require("./routes/user.js");
const post = require("./routes/post.js");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path")

app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));


let sessionOptions = {
  secret: "mysupersecretstring",
  resave: false,
  saveUninitialized: true,
};
app.use(session( sessionOptions));
app.use( flash());

app.get("/register" ,(req, res) =>{
    let { name = "anomamous"} = req.query;
    req.session.name = name;
    req.flash("success" , "user successfully registered");
     console.log(req.session);
    res.redirect("/hello");
})

app.get("/hello" ,(req, res) =>{
    res.locals.messages = req.flash("success");
    res.render("page.ejs" , {name: req.session.name } );
})

app.get("/", (req, res) => {
  res.send("text successful");
});

// app.get("/reqcount" ,(req, res) =>{
//     if(req.session.count) {
//         req.session.count++;
//     }  else{
//         req.session.count = 1;
//     }
//     res.send(`You send request ${req.session.count} times` );
// })

app.use("/users", user);
app.use("/posts", post);

app.listen(3000, () => {
  console.log("server started");
});

// const cookieParser = require("cookie-parser")

// app.use(cookieParser("secretcode"));

// app.get("/getsignedcookie" ,(req, res) =>{
//      res.cookie("made-in" ,"India" ,{signed :true});
//      res.send("signed cookie");
// })

// app.get("/getcookies" ,(req, res) =>{
//     res.cookie("greet" ,"Hello");

//     res.cookie("good" ,"Nice Bro");
//     res.send("cookies");
// })

// app.get("/verify" , (req, res) =>{
//     console.log(req.signedCookies);
//     res.send("verify");
// })

// app.get("/" ,(req, res) =>{
//     console.dir(req.cookies);
//     let {name = "anonamous"} = req.cookies;
//     res.send(`Hii i am ${name}`);
// })
