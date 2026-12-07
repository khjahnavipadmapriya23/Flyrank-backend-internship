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
