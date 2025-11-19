// Tasks.jsx
import React, { useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { addTask, editTask, removeTask, moveTaskInDnD } from "../store/tasksSlice";

// Separate modal component to prevent re-renders
const TaskEditModal = ({ isOpen, onClose, onSubmit, initialData, mode, status, onStatusChange }) => {
  const [formData, setFormData] = useState(initialData);
  const jobs = useSelector(s => s.jobs);
  const priorities = ["Low", "Medium", "High"];
  const statuses = [
    { id: "Pending", name: "Pending" },
    { id: "In Progress", name: "In Progress" },
    { id: "Completed", name: "Completed" }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">
              {mode === "new" ? "Create New Task" : "Edit Task"}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Task Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Enter task title..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Assignment
              </label>
              <select
                value={formData.jobId}
                onChange={(e) => handleInputChange('jobId', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
              >
                <option value="">Select a Job</option>
                {jobs.map(job => (
                  <option key={job.id} value={job.id}>{job.title}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => handleInputChange('priority', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                >
                  {priorities.map(priority => (
                    <option key={priority} value={priority}>{priority}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => onStatusChange(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                >
                  {statuses.map(status => (
                    <option key={status.id} value={status.id}>{status.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assignee
              </label>
              <input
                type="text"
                value={formData.assignee}
                onChange={(e) => handleInputChange('assignee', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Person responsible..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows="3"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                placeholder="Task details and notes..."
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
              >
                {mode === "new" ? "Create Task" : "Save Changes"}
              </button>
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Tasks() {
  const tasks = useSelector(s => s.tasks);
  const jobs = useSelector(s => s.jobs);
  const dispatch = useDispatch();
  
  const statuses = [
    { id: "Pending", name: "Pending", color: "bg-yellow-50 border-yellow-200", textColor: "text-yellow-800" },
    { id: "In Progress", name: "In Progress", color: "bg-blue-50 border-blue-200", textColor: "text-blue-800" },
    { id: "Completed", name: "Completed", color: "bg-green-50 border-green-200", textColor: "text-green-800" }
  ];

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: "new", // "new" or "edit"
    taskId: null,
    status: "Pending"
  });
  const [taskForm, setTaskForm] = useState({
    title: "",
    jobId: "",
    priority: "Medium",
    assignee: "",
    description: ""
  });

  const onDragEnd = useCallback((result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    
    const from = source.droppableId;
    const to = destination.droppableId;
    
    if (from === to) return;
    
    dispatch(moveTaskInDnD({ id: draggableId, status: to }));
  }, [dispatch]);

  const startAdd = useCallback((status) => {
    setModalState({
      isOpen: true,
      mode: "new",
      taskId: null,
      status: status
    });
    setTaskForm({
      title: "",
      jobId: jobs[0]?.id || "",
      priority: "Medium",
      assignee: "",
      description: ""
    });
  }, [jobs]);

  const startEdit = useCallback((task) => {
    setModalState({
      isOpen: true,
      mode: "edit",
      taskId: task.id,
      status: task.status
    });
    setTaskForm({
      title: task.title,
      jobId: task.jobId || "",
      priority: task.priority || "Medium",
      assignee: task.assignee || "",
      description: task.description || ""
    });
  }, []);

  const closeModal = useCallback(() => {
    setModalState({
      isOpen: false,
      mode: "new",
      taskId: null,
      status: "Pending"
    });
  }, []);

  const handleStatusChange = useCallback((newStatus) => {
    setModalState(prev => ({
      ...prev,
      status: newStatus
    }));
  }, []);

  const submitTask = useCallback((formData) => {
    if (!formData.title.trim()) {
      alert("Task title is required");
      return;
    }

    const taskData = {
      title: formData.title.trim(),
      jobId: formData.jobId ? Number(formData.jobId) : null,
      priority: formData.priority,
      assignee: formData.assignee.trim() || null,
      description: formData.description.trim() || null,
      status: modalState.status
    };

    if (modalState.mode === "new") {
      dispatch(addTask(taskData));
    } else {
      dispatch(editTask({ 
        id: modalState.taskId,
        ...taskData
      }));
    }
    closeModal();
  }, [dispatch, modalState.mode, modalState.status, modalState.taskId, closeModal]);

  const quickAdd = useCallback((status) => {
    const title = newTaskTitle.trim();
    if (!title) {
      alert("Please enter a task title");
      return;
    }
    
    const jobId = jobs[0]?.id || null;
    dispatch(addTask({ 
      title, 
      status, 
      jobId, 
      priority: "Medium", 
      assignee: null,
      description: null,
      createdAt: new Date().toISOString().split("T")[0]
    }));
    
    setNewTaskTitle("");
  }, [dispatch, jobs, newTaskTitle]);

  const remove = useCallback((id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      dispatch(removeTask(id));
    }
  }, [dispatch]);

  const getJobTitle = useCallback((jobId) => {
    const job = jobs.find(j => j.id === jobId);
    return job ? job.title : "Unassigned";
  }, [jobs]);

  const getPriorityBadge = useCallback((priority) => {
    const priorityColors = {
      High: "bg-red-100 text-red-800 border-red-200",
      Medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
      Low: "bg-green-100 text-green-800 border-green-200"
    };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${priorityColors[priority] || priorityColors.Medium}`}>
        {priority}
      </span>
    );
  }, []);

  const TaskCard = React.memo(({ task, dragProvided, dragSnapshot }) => (
    <div
      ref={dragProvided.innerRef}
      {...dragProvided.draggableProps}
      {...dragProvided.dragHandleProps}
      className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 transition-all duration-200 ${
        dragSnapshot.isDragging ? 'rotate-2 shadow-lg' : 'hover:shadow-md'
      }`}
    >
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="font-medium text-gray-800 mb-1">{task.title}</div>
            {task.description && (
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{task.description}</p>
            )}
            <div className="flex items-center gap-2 mb-2">
              {getPriorityBadge(task.priority)}
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {getJobTitle(task.jobId)}
              </span>
            </div>
          </div>
          <div className="flex gap-1">
            <button 
              onClick={() => startEdit(task)}
              className="text-gray-400 hover:text-blue-500 transition-colors duration-200 p-1"
              title="Edit task"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button 
              onClick={() => remove(task.id)}
              className="text-gray-400 hover:text-red-500 transition-colors duration-200 p-1"
              title="Delete task"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="space-y-1">
          {task.assignee && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Assigned to: {task.assignee}</span>
            </div>
          )}
          
          {task.createdAt && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Created: {task.createdAt}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  ));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Task Manager</h2>
          <p className="text-gray-600">Drag and drop tasks to update their status</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1.5 rounded-lg">
            Total Tasks: {tasks.length}
          </div>
          <button
            onClick={() => startAdd("Pending")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Task
          </button>
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statuses.map(status => (
            <Droppable droppableId={status.id} key={status.id}>
              {(provided, snapshot) => (
                <div 
                  ref={provided.innerRef} 
                  {...provided.droppableProps} 
                  className={`rounded-xl border-2 min-h-[500px] transition-all duration-200 ${
                    snapshot.isDraggingOver 
                      ? `${status.color} border-dashed border-${status.textColor.split('-')[1]}-300` 
                      : `${status.color} border-${status.textColor.split('-')[1]}-200`
                  }`}
                >
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-2">
                        <h3 className={`font-semibold ${status.textColor}`}>{status.name}</h3>
                        <span className="bg-white px-2 py-1 rounded-full text-xs font-medium">
                          {tasks.filter(t => t.status === status.id).length}
                        </span>
                      </div>
                      <button
                        onClick={() => startAdd(status.id)}
                        className="text-sm px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center gap-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add
                      </button>
                    </div>

                    {/* Quick Add Input */}
                    <div className="mb-4">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newTaskTitle}
                          onChange={(e) => setNewTaskTitle(e.target.value)}
                          placeholder="Quick add task..."
                          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          onKeyPress={(e) => e.key === 'Enter' && quickAdd(status.id)}
                        />
                        <button
                          onClick={() => quickAdd(status.id)}
                          className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
                          title="Quick add task"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Tasks List */}
                    <div className="space-y-3">
                      {tasks.filter(t => t.status === status.id).map((task, idx) => (
                        <Draggable key={task.id} draggableId={task.id} index={idx}>
                          {(dragProvided, dragSnapshot) => (
                            <TaskCard 
                              task={task} 
                              dragProvided={dragProvided} 
                              dragSnapshot={dragSnapshot} 
                            />
                          )}
                        </Draggable>
                      ))}
                    </div>

                    {provided.placeholder}

                    {tasks.filter(t => t.status === status.id).length === 0 && (
                      <div className="text-center py-8 text-gray-400">
                        <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <p className="text-sm">No tasks in {status.name.toLowerCase()}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>

      {/* Edit/Add Modal */}
      <TaskEditModal 
        isOpen={modalState.isOpen}
        onClose={closeModal}
        onSubmit={submitTask}
        initialData={taskForm}
        mode={modalState.mode}
        status={modalState.status}
        onStatusChange={handleStatusChange}
      />

      {tasks.length === 0 && !modalState.isOpen && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
          <p className="text-gray-500 mb-4">Start by adding tasks to any of the columns above</p>
          <button 
            onClick={() => startAdd("Pending")}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
          >
            Create Your First Task
          </button>
        </div>
      )}
    </div>
  );
}