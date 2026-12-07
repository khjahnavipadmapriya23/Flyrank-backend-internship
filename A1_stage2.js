const express = require("express");
const app = express();
const PORT = 3000;
const tasks = [
{id : 1, title : "Learn Backend", done : true},
{id : 2, title : "Build consistency", done : false},
{id : 3, title : "Reduce Screen time", done : false}
];

app.get('/tasks',(req,res)=>{
res.json(tasks);
});

app.get('/tasks/:id',(req,res)=>{
const id = Number(req.params.id);
const task = tasks.find(t=>t.id==id);
if(!task){
 return res.status(404).json({error : `Task ${id} not found`});
}
res.json(task);
});

app.listen(PORT,()=>{
console.log(`Server is running on http://localhost:${PORT}`);
});