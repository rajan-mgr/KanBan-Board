import React from 'react'
import { Draggable } from '@hello-pangea/dnd'
import "../styles/Task.css"

function Task({ task, index }) {
  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="task-container"
          style={{
            ...provided.draggableProps.style,
            backgroundColor: snapshot.isDragging ? "#d3f9d8" : "#fff",
          }}
        >
          {task.content}
        </div>
      )}
    </Draggable>
  )
}

export default Task
