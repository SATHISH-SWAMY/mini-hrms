import { Check, Filter, Plus, Search } from 'lucide-react'
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import EmployeeTable from '../component/EmployeeTable'
import { EmployeeContext } from '../context/EmployeeContext';
import { Link } from 'react-router-dom';

function EmployeeList() {

  const { employees } = useContext(EmployeeContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(emp => emp.status === 'Active');
  const inactiveEmployees = employees.filter(emp => emp.status === 'Inactive');

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchesSearch =
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.role.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || emp.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [employees, searchTerm, statusFilter]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className='bg-white shadow-sm border-b border-gray-200 p-6 sm:p-6'>
        <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4'>
          <div className="text-center sm:text-left">
            <h1  className="text-xl sm:text-2xl font-bold text-gray-900">Employee Management System</h1>
            <p className='text-gray-600 mt-1 text-sm sm:text-base' >Manage your team efficiently</p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto" >
            <div className="relative w-full sm:w-64">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} type='text' placeholder='Search employees...' />
            </div>
            <div className="relative">
              <div className="relative" ref={dropdownRef}>
                <button
                  className="p-2 text-gray-500 hover:text-gray-700 border rounded-lg flex items-center justify-center sm:justify-between gap-2 w-full sm:w-auto text-sm"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <Filter className="w-5 h-5" />
                  <span className="hidden sm:inline">{statusFilter}</span>
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-50">
                    {["All", "Active", "Inactive"].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setStatusFilter(option);
                          setIsDropdownOpen(false);
                        }}
                        className={`flex items-center justify-between w-full px-4 py-2 text-left text-sm hover:bg-gray-100 ${statusFilter === option ? "font-semibold text-blue-600" : "text-gray-700"
                          }`}
                      >
                        {option}
                        {statusFilter === option && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="p-4 sm:p-6">

        {/* Employee List Section */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="p-4 sm:p-6  border-b border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 ">
              <div className="text-center sm:text-left">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Employee List</h2>
                <p className="text-gray-600 mt-1 text-sm sm:text-base">A list of all employees in your company</p>
              </div>
              <Link
                to="/add-employee"
                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center text-sm sm:text-base"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Employee
              </Link>
            </div>
          </div>
        </div>


        <EmployeeTable employees={filteredEmployees} />
      </div>

    </div>
  )
}

export default EmployeeList