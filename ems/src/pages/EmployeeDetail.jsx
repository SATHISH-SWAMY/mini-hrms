import React, { useContext } from 'react'
import { EmployeeContext } from '../context/EmployeeContext';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Edit } from 'lucide-react';

function EmployeeDetail() {
  const { employees } = useContext(EmployeeContext);
  const { id } = useParams();
  const employee = employees.find(emp => emp.id === parseInt(id));


  if (!employee) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Employee Not Found</h2>
          <button
            onClick={() => onBack && onBack()}
            className="text-blue-600 hover:text-blue-800"
          >
            Return to Employee List
          </button>
        </div>
      </div>
    );
  }

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getAvatarColor = (id) => {
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500', 'bg-yellow-500', 'bg-indigo-500'];
    return colors[id % colors.length];
  };



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link to='/' className="mr-4 text-gray-600 hover:text-gray-800">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Employee Details</h1>
              <p className="text-gray-600 mt-1">View employee information</p>
            </div>
          </div>
          <Link
            to={`/edit/${employee.id}`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit Employee
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6">
            {/* Employee Header */}
            <div className="flex items-center mb-6 pb-6 border-b border-gray-200">
              <div className={`w-20 h-20 rounded-full ${getAvatarColor(employee.id)} flex items-center justify-center text-white font-bold text-xl mr-6`}>
                {getInitials(employee.name)}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{employee.name}</h2>
                <p className="text-gray-600 text-lg">{employee.role}</p>
                <span className={`mt-2 inline-flex px-3 py-1 text-sm font-semibold rounded-full ${employee.status === 'Active'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                  }`}>
                  {employee.status}
                </span>
              </div>
            </div>

            {/* Employee Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Full Name</label>
                    <p className="text-gray-900">{employee.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Email Address</label>
                    <p className="text-gray-900">{employee.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Employee ID</label>
                    <p className="text-gray-900">EMP-{employee.id.toString().padStart(3, '0')}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Work Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Department</label>
                    <p className="text-gray-900">{employee.department}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Role/Position</label>
                    <p className="text-gray-900">{employee.role}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Date of Joining</label>
                    <p className="text-gray-900">{new Date(employee.dateOfJoining).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Status</label>
                    <p className="text-gray-900">{employee.status}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeDetail