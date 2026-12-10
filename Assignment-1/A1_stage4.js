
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
