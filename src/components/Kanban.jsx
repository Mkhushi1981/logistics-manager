import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { createTask, moveTask, deleteTask } from "../store/tasksSlice";
import { nanoid } from "@reduxjs/toolkit";
import { Card, CardContent } from "./ui/Card";

export default function Kanban() {
  const dispatch = useDispatch();
  const tasks = useSelector(s => s.tasks);
  const statuses = ["Pending", "In Progress", "Completed"];

  function onDragEnd(result) {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    const from = source.droppableId;
    const to = destination.droppableId;
    const atIndex = destination.index;
    if (from === to) return; // skip reordering logic for now
    dispatch(moveTask({ from, to, taskId: draggableId, atIndex }));
  }

  const addTask = (status) => {
    const title = prompt("Task title:");
    if (!title) return;
    const payload = { title, jobId: null, assignee: null, priority: "Medium", createdAt: new Date().toISOString().split("T")[0] };
    dispatch(createTask(status, payload));
  };

  const remove = (status, id) => {
    if (!confirm("Delete?")) return;
    dispatch(deleteTask({ status, taskId: id }));
  };

  return (
    <Card className="rounded-3xl shadow-lg border bg-white">
      <CardContent className="p-4">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {statuses.map(status => (
              <Droppable droppableId={status} key={status}>
                {(provided) => (
                  <div ref={provided.innerRef} {...provided.droppableProps} className="bg-gray-50 p-4 rounded-2xl min-h-[200px]">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{status} <span className="text-sm text-gray-500">({tasks[status]?.length || 0})</span></h3>
                      <button className="text-sm px-3 py-1 border rounded" onClick={() => addTask(status)}>+ Add</button>
                    </div>

                    {(tasks[status] || []).map((task, idx) => (
                      <Draggable key={task.id} draggableId={task.id} index={idx}>
                        {(dragProvided) => (
                          <div ref={dragProvided.innerRef} {...dragProvided.draggableProps} {...dragProvided.dragHandleProps} className="mb-3 p-3 bg-white rounded-lg shadow-sm">
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="font-medium">{task.title}</div>
                                <div className="text-xs text-gray-500">Created: {task.createdAt}</div>
                              </div>
                              <div className="flex flex-col gap-2 items-end">
                                <button className="text-xs text-red-500" onClick={() => remove(status, task.id)}>Delete</button>
                              </div>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}

                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            ))}
          </div>
        </DragDropContext>
      </CardContent>
    </Card>
  );
}
