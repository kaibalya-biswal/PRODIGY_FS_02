import React, { useState, useEffect } from 'react'
import { employeeService } from '../../services/employeeService'
import EmployeeCard from './EmployeeCard'
import EmployeeForm from './EmployeeForm'
import './EmployeeList.css'

const EmployeeList = () => {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)

  useEffect(() => {
    loadEmployees()
  }, [])

  const loadEmployees = async () => {
    setLoading(true)
    setError('')
    
    try {
      const { data, error } = await employeeService.getEmployees()
      if (error) {
        setError('Failed to load employees')
      } else {
        setEmployees(data || [])
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchTerm.trim()) {
      loadEmployees()
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const { data, error } = await employeeService.searchEmployees(searchTerm)
      if (error) {
        setError('Search failed')
      } else {
        setEmployees(data || [])
      }
    } catch (err) {
      setError('Search error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleAddEmployee = () => {
    setEditingEmployee(null)
    setShowForm(true)
  }

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee)
    setShowForm(true)
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditingEmployee(null)
  }

  const handleFormSubmit = async (employeeData) => {
    try {
      if (editingEmployee) {
        const { error } = await employeeService.updateEmployee(editingEmployee.id, employeeData)
        if (error) {
          throw error
        }
      } else {
        const { error } = await employeeService.createEmployee(employeeData)
        if (error) {
          throw error
        }
      }
      
      setShowForm(false)
      setEditingEmployee(null)
      loadEmployees()
    } catch (err) {
      console.error('Error saving employee:', err)
      throw err
    }
  }

  const handleDeleteEmployee = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return
    }

    try {
      const { error } = await employeeService.deleteEmployee(id)
      if (error) {
        setError('Failed to delete employee')
      } else {
        loadEmployees()
      }
    } catch (err) {
      setError('Delete error occurred')
    }
  }

  const filteredEmployees = employees.filter(employee => {
    if (!searchTerm) return true
    const searchLower = searchTerm.toLowerCase()
    return (
      employee.first_name.toLowerCase().includes(searchLower) ||
      employee.last_name.toLowerCase().includes(searchLower) ||
      employee.email.toLowerCase().includes(searchLower) ||
      employee.position.toLowerCase().includes(searchLower) ||
      employee.department.toLowerCase().includes(searchLower)
    )
  })

  if (showForm) {
    return (
      <EmployeeForm
        employee={editingEmployee}
        onSubmit={handleFormSubmit}
        onClose={handleFormClose}
      />
    )
  }

  return (
    <div className="employee-list-container">
      <div className="employee-list-header">
        <h1>Employee Management</h1>
        <button 
          className="add-employee-btn"
          onClick={handleAddEmployee}
        >
          + Add Employee
        </button>
      </div>

      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading employees...</p>
        </div>
      ) : (
        <div className="employee-grid">
          {filteredEmployees.length === 0 ? (
            <div className="no-employees">
              <p>No employees found</p>
            </div>
          ) : (
            filteredEmployees.map((employee) => (
              <EmployeeCard
                key={employee.id}
                employee={employee}
                onEdit={handleEditEmployee}
                onDelete={handleDeleteEmployee}
              />
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default EmployeeList

