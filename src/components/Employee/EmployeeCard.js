import React from 'react'
import './EmployeeCard.css'

const EmployeeCard = ({ employee, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatSalary = (salary) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(salary)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return '#48bb78'
      case 'inactive':
        return '#ed8936'
      case 'terminated':
        return '#f56565'
      default:
        return '#a0aec0'
    }
  }

  return (
    <div className="employee-card">
      <div className="employee-card-header">
        <div className="employee-avatar">
          {employee.first_name.charAt(0)}{employee.last_name.charAt(0)}
        </div>
        <div className="employee-status">
          <span 
            className="status-badge"
            style={{ backgroundColor: getStatusColor(employee.status) }}
          >
            {employee.status}
          </span>
        </div>
      </div>

      <div className="employee-info">
        <h3 className="employee-name">
          {employee.first_name} {employee.last_name}
        </h3>
        <p className="employee-position">{employee.position}</p>
        <p className="employee-department">{employee.department}</p>
      </div>

      <div className="employee-details">
        <div className="detail-item">
          <span className="detail-label">Email:</span>
          <span className="detail-value">{employee.email}</span>
        </div>
        
        {employee.phone && (
          <div className="detail-item">
            <span className="detail-label">Phone:</span>
            <span className="detail-value">{employee.phone}</span>
          </div>
        )}
        
        {employee.salary && (
          <div className="detail-item">
            <span className="detail-label">Salary:</span>
            <span className="detail-value">{formatSalary(employee.salary)}</span>
          </div>
        )}
        
        <div className="detail-item">
          <span className="detail-label">Hire Date:</span>
          <span className="detail-value">{formatDate(employee.hire_date)}</span>
        </div>
      </div>

      <div className="employee-actions">
        <button 
          className="edit-btn"
          onClick={() => onEdit(employee)}
        >
          Edit
        </button>
        <button 
          className="delete-btn"
          onClick={() => onDelete(employee.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default EmployeeCard

