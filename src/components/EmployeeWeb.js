import React from 'react';
import './EmployeeWeb.css';

class EmployeeWeb extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      title: '',
      department: ''
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState({
      [name]: value
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    this.props.addEmployee(this.state);

    console.log(this.state);

    this.setState({
      name: '',
      email: '',
      title: '',
      department: ''
    });
  };

  render() {
    return (
      <div className="form-container">
        <h2>Employee Form</h2>

        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Employee Name"
            value={this.state.name}
            onChange={this.handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Employee Email"
            value={this.state.email}
            onChange={this.handleChange}
          />

          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={this.state.title}
            onChange={this.handleChange}
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={this.state.department}
            onChange={this.handleChange}
          />

          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}

export default EmployeeWeb;