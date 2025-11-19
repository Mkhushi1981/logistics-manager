// Jobs.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addJob, editJob, removeJob } from "../store/jobsSlice";

export default function Jobs() {
  const jobs = useSelector(s => s.jobs);
  const subServices = useSelector(s => s.subServices);
  const dispatch = useDispatch();

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ 
    subServiceId: subServices[0]?.id || "", 
    title: "", 
    driver: "", 
    status: "Active" 
  });

  function startAdd() {
    setEditing("new");
    setForm({ 
      subServiceId: subServices[0]?.id || "", 
      title: "", 
      driver: "", 
      status: "Active" 
    });
  }

  function startEdit(j) {
    setEditing(j.id);
    setForm({ 
      subServiceId: j.subServiceId, 
      title: j.title, 
      driver: j.driver, 
      status: j.status 
    });
  }

  function cancelEdit() {
    setEditing(null);
    setForm({ subServiceId: "", title: "", driver: "", status: "Active" });
  }

  function submit() {
    if (!form.title.trim()) {
      alert("Job title is required");
      return;
    }
    if (!form.subServiceId) {
      alert("Please select a sub-service");
      return;
    }

    if (editing === "new") {
      dispatch(addJob({ 
        ...form, 
        subServiceId: Number(form.subServiceId),
        createdAt: new Date().toISOString().split("T")[0] 
      }));
    } else {
      dispatch(editJob({ 
        id: editing, 
        ...form,
        subServiceId: Number(form.subServiceId)
      }));
    }
    cancelEdit();
  }

  const getStatusBadge = (status) => {
    const statusColors = {
      Active: "bg-green-100 text-green-800 border-green-200",
      Inactive: "bg-gray-100 text-gray-800 border-gray-200",
      Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      Completed: "bg-blue-100 text-blue-800 border-blue-200"
    };
    
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[status] || statusColors.Inactive}`}>
        {status}
      </span>
    );
  };

  const getSubServiceName = (subServiceId) => {
    const subService = subServices.find(s => s.id === subServiceId);
    return subService ? subService.name : "Unknown Sub-Service";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Jobs</h2>
          <p className="text-gray-600">Manage and track job assignments</p>
        </div>
        <button 
          onClick={startAdd} 
          className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-green-600 text-white font-medium hover:from-emerald-700 hover:to-green-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
          disabled={subServices.length === 0}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Job
        </button>
      </div>

      {subServices.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <p className="text-yellow-800">You need to create sub-services first before adding jobs.</p>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {jobs.map(j => (
          <div key={j.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 p-6">
            {editing === j.id ? (
              <div className="space-y-4">
                <select 
                  value={form.subServiceId} 
                  onChange={e => setForm({...form, subServiceId: e.target.value})} 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white"
                >
                  <option value="">Select Sub-Service</option>
                  {subServices.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
                
                <input 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200" 
                  placeholder="Job Title" 
                  value={form.title} 
                  onChange={e => setForm({...form, title: e.target.value})} 
                  autoFocus
                />
                
                <input 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200" 
                  placeholder="Driver Name" 
                  value={form.driver} 
                  onChange={e => setForm({...form, driver: e.target.value})} 
                />
                
                <select 
                  value={form.status} 
                  onChange={e => setForm({...form, status: e.target.value})} 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </select>
                
                <div className="flex gap-2 pt-2">
                  <button 
                    onClick={submit} 
                    className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors duration-200"
                  >
                    Save
                  </button>
                  <button 
                    onClick={cancelEdit}
                    className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg text-gray-800">{j.title}</h3>
                    {getStatusBadge(j.status)}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>Driver: {j.driver || "Not assigned"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                      <span>Sub-Service: {getSubServiceName(j.subServiceId)}</span>
                    </div>
                  </div>
                  {j.createdAt && (
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>Created: {j.createdAt}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2 ml-4">
                  <button 
                    onClick={() => startEdit(j)}
                    className="px-4 py-2 border border-green-600 text-green-600 rounded-lg font-medium hover:bg-green-50 transition-colors duration-200 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>
                  <button 
                    onClick={() => {
                      if (window.confirm("Are you sure you want to delete this job?")) {
                        dispatch(removeJob(j.id));
                      }
                    }}
                    className="px-4 py-2 border border-red-600 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors duration-200 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {editing === "new" && subServices.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border-2 border-dashed border-green-200 p-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gray-800">Create New Job</h3>
              
              <select 
                value={form.subServiceId} 
                onChange={e => setForm({...form, subServiceId: e.target.value})} 
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white"
              >
                <option value="">Select Sub-Service</option>
                {subServices.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              
              <input 
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200" 
                placeholder="Job Title" 
                value={form.title} 
                onChange={e => setForm({...form, title: e.target.value})} 
                autoFocus
              />
              
              <input 
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200" 
                placeholder="Driver Name" 
                value={form.driver} 
                onChange={e => setForm({...form, driver: e.target.value})} 
              />
              
              <select 
                value={form.status} 
                onChange={e => setForm({...form, status: e.target.value})} 
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
              
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={submit} 
                  className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors duration-200"
                >
                  Create Job
                </button>
                <button 
                  onClick={cancelEdit}
                  className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {jobs.length === 0 && editing !== "new" && subServices.length > 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs yet</h3>
          <p className="text-gray-500 mb-4">Start creating jobs to manage your work assignments</p>
          <button 
            onClick={startAdd} 
            className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors duration-200"
          >
            Create Job
          </button>
        </div>
      )}
    </div>
  );
}