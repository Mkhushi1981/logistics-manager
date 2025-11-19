// Services.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addService, editService, removeService } from "../store/servicesSlice";

export default function Services() {
  const services = useSelector(s => s.services);
  const dispatch = useDispatch();

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", desc: "" });

  function startAdd() {
    setEditing("new");
    setForm({ name: "", desc: "" });
  }

  function startEdit(s) {
    setEditing(s.id);
    setForm({ name: s.name, desc: s.desc });
  }

  function cancelEdit() {
    setEditing(null);
    setForm({ name: "", desc: "" });
  }

  function submit() {
    if (!form.name.trim()) {
      alert("Service name is required");
      return;
    }
    
    if (editing === "new") {
      dispatch(addService({ 
        name: form.name.trim(), 
        desc: form.desc.trim() 
      }));
    } else {
      dispatch(editService({ 
        id: editing, 
        name: form.name.trim(), 
        desc: form.desc.trim() 
      }));
    }
    cancelEdit();
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Services</h2>
          <p className="text-gray-600">Manage your service offerings</p>
        </div>
        <button 
          onClick={startAdd} 
          className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Service
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(s => (
          <div key={s.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 overflow-hidden">
            <div className="p-6">
              {editing === s.id ? (
                <div className="space-y-4">
                  <input 
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200" 
                    value={form.name} 
                    onChange={e => setForm({...form, name: e.target.value})} 
                    placeholder="Service Name" 
                    autoFocus
                  />
                  <textarea 
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none" 
                    rows="3"
                    value={form.desc} 
                    onChange={e => setForm({...form, desc: e.target.value})} 
                    placeholder="Service Description" 
                  />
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
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">{s.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{s.desc || "No description provided"}</p>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button 
                      onClick={() => startEdit(s)}
                      className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </button>
                    <button 
                      onClick={() => dispatch(removeService(s.id))}
                      className="flex-1 px-4 py-2 border border-red-600 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors duration-200 flex items-center justify-center gap-2"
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
          </div>
        ))}

        {editing === "new" && (
          <div className="bg-white rounded-xl shadow-sm border-2 border-dashed border-blue-200 p-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gray-800">Create New Service</h3>
              <input 
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200" 
                value={form.name} 
                onChange={e => setForm({...form, name: e.target.value})} 
                placeholder="Service Name" 
                autoFocus
              />
              <textarea 
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none" 
                rows="3"
                value={form.desc} 
                onChange={e => setForm({...form, desc: e.target.value})} 
                placeholder="Service Description" 
              />
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={submit} 
                  className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors duration-200"
                >
                  Create Service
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

      {services.length === 0 && editing !== "new" && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No services yet</h3>
          <p className="text-gray-500 mb-4">Get started by creating your first service</p>
          <button 
            onClick={startAdd} 
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
          >
            Create Service
          </button>
        </div>
      )}
    </div>
  );
}