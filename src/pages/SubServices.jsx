// SubServices.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addSubService, editSubService, removeSubService } from "../store/subServicesSlice";

export default function SubServices() {
  const subServices = useSelector(s => s.subServices);
  const services = useSelector(s => s.services);
  const dispatch = useDispatch();

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ 
    serviceId: services[0]?.id || "", 
    name: "", 
    department: "" 
  });

  function startAdd() {
    setEditing("new");
    setForm({ 
      serviceId: services[0]?.id || "", 
      name: "", 
      department: "" 
    });
  }

  function startEdit(s) {
    setEditing(s.id);
    setForm({ 
      serviceId: s.serviceId, 
      name: s.name, 
      department: s.department 
    });
  }

  function cancelEdit() {
    setEditing(null);
    setForm({ serviceId: "", name: "", department: "" });
  }

  function submit() {
    if (!form.name.trim()) {
      alert("Sub-service name is required");
      return;
    }
    if (!form.serviceId) {
      alert("Please select a service");
      return;
    }

    if (editing === "new") {
      dispatch(addSubService({
        serviceId: Number(form.serviceId),
        name: form.name.trim(),
        department: form.department.trim()
      }));
    } else {
      dispatch(editSubService({ 
        id: editing, 
        serviceId: Number(form.serviceId),
        name: form.name.trim(),
        department: form.department.trim()
      }));
    }
    cancelEdit();
  }

  const getServiceName = (serviceId) => {
    const service = services.find(s => s.id === serviceId);
    return service ? service.name : "Unknown Service";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Sub-Services</h2>
          <p className="text-gray-600">Manage sub-services under your main services</p>
        </div>
        <button 
          onClick={startAdd} 
          className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
          disabled={services.length === 0}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Sub-Service
        </button>
      </div>

      {services.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <p className="text-yellow-800">You need to create services first before adding sub-services.</p>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subServices.map(s => (
          <div key={s.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 overflow-hidden">
            <div className="p-6">
              {editing === s.id ? (
                <div className="space-y-4">
                  <select 
                    value={form.serviceId} 
                    onChange={e => setForm({...form, serviceId: e.target.value})} 
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white"
                  >
                    <option value="">Select Service</option>
                    {services.map(ss => (
                      <option key={ss.id} value={ss.id}>{ss.name}</option>
                    ))}
                  </select>
                  <input 
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200" 
                    value={form.name} 
                    onChange={e => setForm({...form, name: e.target.value})} 
                    placeholder="Sub-Service Name" 
                    autoFocus
                  />
                  <input 
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200" 
                    value={form.department} 
                    onChange={e => setForm({...form, department: e.target.value})} 
                    placeholder="Department" 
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
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-gray-800 mb-1">{s.name}</h3>
                      <p className="text-sm text-purple-600 font-medium mb-2">
                        {getServiceName(s.serviceId)}
                      </p>
                      <p className="text-gray-600 text-sm">
                        <span className="font-medium">Department:</span> {s.department || "Not specified"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button 
                      onClick={() => startEdit(s)}
                      className="flex-1 px-4 py-2 border border-purple-600 text-purple-600 rounded-lg font-medium hover:bg-purple-50 transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </button>
                    <button 
                      onClick={() => dispatch(removeSubService(s.id))}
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

        {editing === "new" && services.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border-2 border-dashed border-purple-200 p-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gray-800">Create New Sub-Service</h3>
              <select 
                value={form.serviceId} 
                onChange={e => setForm({...form, serviceId: e.target.value})} 
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white"
              >
                <option value="">Select Service</option>
                {services.map(ss => (
                  <option key={ss.id} value={ss.id}>{ss.name}</option>
                ))}
              </select>
              <input 
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200" 
                value={form.name} 
                onChange={e => setForm({...form, name: e.target.value})} 
                placeholder="Sub-Service Name" 
                autoFocus
              />
              <input 
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200" 
                value={form.department} 
                onChange={e => setForm({...form, department: e.target.value})} 
                placeholder="Department" 
              />
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={submit} 
                  className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors duration-200"
                >
                  Create Sub-Service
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

      {subServices.length === 0 && editing !== "new" && services.length > 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No sub-services yet</h3>
          <p className="text-gray-500 mb-4">Create sub-services to organize your offerings</p>
          <button 
            onClick={startAdd} 
            className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors duration-200"
          >
            Create Sub-Service
          </button>
        </div>
      )}
    </div>
  );
}