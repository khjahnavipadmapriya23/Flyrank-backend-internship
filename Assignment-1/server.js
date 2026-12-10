const express = require("express"); 
const swaggerUi = require("swagger-ui-express");
const openapiDocument = require("./openapi.json");


const app = express();
const PORT = 3000;

app.use(express.json()); 
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiDocument));

const tasks = [
{id: 1, title: "Learn Backend", done: true },
{id: 2, title: "Build consistency", done: false },
{id: 3, title: "Reduce screen time", done: false }
];

let nextId = 4;


// stage 1


app.get("/", (req,res)=>{
res.json({ name : "Task API", version: "1.0", endpoints: ["/tasks"] });
});

app.get("/health",(req,res)=>{
res.json({ status: "ok" });
});


//stage 2


app.get("/tasks", (req,res)=>{
res.json(tasks);
});

app.get("/tasks/:id", (req,res)=>{
const id = Number(req.params.id);
const task = tasks.find(t => t.id === id)

if(!task){
return res.status(404).json({error: `Task ${id} not found`});
}
res.json(task)
});


//stage 3


app.post("/tasks",(req,res)=>{
const body = req.body || {}
const title = body.title;

if(typeof title !== "string" || title.trim() === ""){
return res.status(400).json({
error: "title is required and must not be empty"
});
}

const newTask = { id : nextId, title : title.trim(), done : false };
nextId++;
tasks.push(newTask);
res.status(201).json(newTask);
});


//stage 4


app.put("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ error: `Task ${id} not found` });
    }

    const body = req.body || {};

    if (body.title === undefined && body.done === undefined) {
        return res.status(400).json({ error: "send title and/or done" });
    }

    if (body.title !== undefined &&
        (typeof body.title !== "string" || body.title.trim() === "")) {
        return res.status(400).json({ error: "title must be a non-empty string" });
    }

    if (body.done !== undefined && typeof body.done !== "boolean") {
        return res.status(400).json({ error: "done must be either true or false" });
    }

    if (body.title !== undefined) task.title = body.title.trim();
    if (body.done !== undefined) task.done = body.done;

    res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ error: `Task ${id} not found` });
    }

    tasks.splice(index, 1);
    return res.status(204).send();
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});