import React, { useContext, useState } from 'react'
import { EmployeeContext } from '../context/EmployeeContext';
import { Edit, Eye, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function EmployeeTable({ employees = [] }) {

  const [currentPage, setCurrentPage] = useState(1);
  const employeesPerPage = 5;

  const {  handleDeleteEmployee } = useContext(EmployeeContext);
  console.log("employees in table", employees);

  const indexOfLast = currentPage * employeesPerPage;
  const indexOfFirst = indexOfLast - employeesPerPage;
  const currentEmployees = employees.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(employees.length / employeesPerPage);


  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };


  const getAvatarColor = (id) => {
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500', 'bg-yellow-500', 'bg-indigo-500'];
    return colors[id % colors.length];
  };

  const deleteEmployee = (id) => {
    handleDeleteEmployee(id)
  }


  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className='overflow-x-auto' >
        <table className="w-full  sm:table">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Department
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {currentEmployees.map((employee) => (
              <tr key={employee.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full ${getAvatarColor(employee.id)} flex items-center justify-center text-white font-medium text-sm mr-3`}>
                      {getInitials(employee.name)}
                    </div>
                    <div className="text-sm  font-medium text-gray-900 ">
                      {employee.name}
                    </div>
                  </div>
                </td>
                <td className="px-6 text-center py-4 whitespace-nowrap text-sm text-gray-900">
                  {employee.department}
                </td>
                <td className="px-6 text-center py-4 whitespace-nowrap text-sm text-gray-900">
                  {employee.role}
                </td>
                <td className="px-6 text-center py-4 whitespace-nowrap text-sm text-gray-900">
                  {employee.email}
                </td>
                <td className="px-6 text-center py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${employee.status === 'Active'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                    }`}>
                    {employee.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center whitespace-nowrap text-sm font-medium space-x-3 gap-2">
                  <Link
                    to={`/employee-detail/${employee.id}`}
                    className="text-blue-600 hover:text-blue-900 inline-flex items-center px-2"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                  <Link
                    to={`/edit/${employee.id}`}
                    className="text-green-600 hover:text-green-900 inline-flex items-center px-2"
                  >
                    <Edit className="w-4 h-4" />
                  </Link>
                  <button onClick={() => deleteEmployee(employee.id)} className="text-red-600 hover:text-red-900 inline-flex items-center px-2">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      <div className="flex justify-between items-center px-6 py-4 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          Showing {indexOfFirst + 1}–{Math.min(indexOfLast, employees.length)} of {employees.length} employees
        </p>
        <div className="flex space-x-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 border rounded ${currentPage === i + 1 ? "bg-blue-600 text-white" : ""}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

    </div>
  )
}

export default EmployeeTable