import React, { useState } from 'react'
import { Droppable } from '@hello-pangea/dnd'
import Task from './Task'
import "../styles/Column.css"

function Column({ title, tasks, id, addTask }) {
  const [newTask, setNewTask] = useState('')

  const handleAddTask = () => {
    if (newTask.trim() === '') return
    addTask(newTask, id)
    setNewTask('')
  }

  return (
    <div className="c-center">
      <div className="column-container">
        <h3>{title}</h3>

        {/* Show input only for To-Do column (id === "1") */}
        {id === "1" && (
          <div className="input-field" style={{ marginBottom: 8 }}>
            <input
              type="text"
              placeholder="Add task..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              style={{ padding: 6, width: '70%' }}
            />
            <button onClick={handleAddTask} style={{ padding: 6, marginLeft: 4, borderRadius:4, }}>Add</button>
          </div>
        )}

        <Droppable droppableId={id}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              style={{
                backgroundColor: snapshot.isDraggingOver,
                minHeight: 100,
                padding: 8,
              }}
            >
              {tasks.map((task, index) => (
                <Task key={task.id} task={task} index={index} />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </div>
  )
}

export default Column
