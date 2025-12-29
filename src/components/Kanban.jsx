import React, { useState, useEffect } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import Column from "./Column";
import { v4 as uuidv4 } from "uuid";

function Kanban() {
  const [columns, setColumns] = useState({
    1: { title: "To-Do", tasks: [] },
    2: { title: "Completed", tasks: [] },
    3: { title: "Backlog", tasks: [] },
  });

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((res) => res.json())
      .then((json) => {
        const incompleted = json
          .filter((t) => !t.completed)
          .map((t) => ({
            id: t.id.toString(),
            content: t.title,
          }));

        const completed = json
          .filter((t) => t.completed)
          .map((t) => ({
            id: t.id.toString(),
            content: t.title,
          }));

        setColumns((prev) => ({
          ...prev,
          1: { ...prev["1"], tasks: incompleted },
          2: { ...prev["2"], tasks: completed },
        }));
      });
  }, []);

  const handleDragEnd = (result) => {
    const { destination, source } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;

    const sourceTasks = Array.from(columns[source.droppableId].tasks);
    const destTasks = Array.from(columns[destination.droppableId].tasks);

    const [movedTask] = sourceTasks.splice(source.index, 1);
    destTasks.splice(destination.index, 0, movedTask);

    setColumns((prev) => ({
      ...prev,
      [source.droppableId]: { ...prev[source.droppableId], tasks: sourceTasks },
      [destination.droppableId]: {
        ...prev[destination.droppableId],
        tasks: destTasks,
      },
    }));
  };

  const addTask = (content, columnId) => {
    if (columnId !== "1") return; // only add to To-Do
    const newTask = { id: uuidv4(), content };
    setColumns((prev) => ({
      ...prev,
      1: { ...prev["1"], tasks: [newTask, ...prev["1"].tasks] },
    }));
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <h2 style={{ textAlign: "center" , padding: 25 }}>Progress Board</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 16,
        }}
      >
        {Object.entries(columns).map(([id, col]) => (
          <Column
            key={id}
            id={id}
            title={col.title}
            tasks={col.tasks}
            addTask={addTask}
          />
        ))}
      </div>
    </DragDropContext>
  );
}

export default Kanban;
