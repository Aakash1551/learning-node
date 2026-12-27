const express = require('express')
const users = require("./MOCK_DATA.json")
const app = express()
const fs = require("fs")
const port = 3000

//Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use((req,res,next) => {
    console.log("Hello from middle ware 1");
    next();
    
});

app.use((req,res,next) => {
    console.log("Hello from middle ware 2");
    return res.json({msg:"Hey"});
    
});



app.get('/users', (req, res) => {
    const html = `
    <ul>
      ${users.map(user => `<li>${user.first_name} ${user.last_name} - ${user.job_title}</li>`).join("")}
    </ul>
  `;
    res.send(html);
})
//rest api
app.get('/api/users', (req, res) => (res.json(users)))

app.get('/api/users/:id', (req, res) => {
    const id = Number(req.params.id)
    const user = users.filter(user => user.id === id)
    return res.json(user);
})

app.post('/api/users', (req, res) => {
    const body = req.body;
    console.log(body);

    if (!body || !body.first_name) {
        return res.status(400).json({ status: "error", message: "Body missing or invalid" });
    }

    const newUser = { id: users.length + 1, ...body };
    users.push(newUser);
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users, null, 2), (err) => {
        if (err) {
            return res.status(500).json({ status: "error", message: err.message });
        }
        return res.status(201).json({ status: "success", id: newUser.id });
    })
});

app.patch('/api/users/:id', (req, res) =>{
    const id = Number(req.params.id)
    const user = users.find(u => u.id === id);    const body = req.body;
    if (!user) {
        return res.status(404).json({ status: "error", message: "User not found" });
    }
    if (!body || Object.keys(body).length === 0) {
        return res.status(400).json({ status: "error", message: "Body missing or invalid" });
    }

    user.first_name = body.first_name ?? user.first_name;
    user.last_name = body.last_name ?? user.last_name;
    user.email = body.email ?? user.email;
    user.gender = body.gender ?? user.gender;
    user.job_title = body.job_title ?? user.job_title;

    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users, null, 2), (err) => {
        if (err) {
            return res.status(500).json({ status: "error", message: err.message });
        }
        return res.json({ status: "success", user });
    });



})

app.delete('/api/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ status: "error", message: "User not found" });
    }

    const [deletedUser] = users.splice(index, 1);

    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users, null, 2), (err) => {
        if (err) {
            return res.status(500).json({ status: "error", message: err.message });
        }
        return res.json({ status: "success", user: deletedUser });
    });
});

app.listen(port, () => console.log(`Server Started on port ${port}!`))