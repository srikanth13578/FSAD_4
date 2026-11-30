import React from "react";

const initStudents = [
  { slno: 1, name: "stud1", usn: "rvce1", tmarks: 150 },
  { slno: 2, name: "stud2", usn: "rvce2", tmarks: 145 },
];

class StudentRow extends React.Component {
  render() {
    const { slno, name, usn, tmarks } = this.props.student;
    return (
      <tr>
        <td>{slno}</td>
        <td>{name}</td>
        <td>{usn}</td>
        <td>{tmarks}</td>
      </tr>
    );
  }
}

class StudentsTable extends React.Component {
  render() {
    return (
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Student Name</th>
            <th>USN</th>
            <th>Total Marks</th>
          </tr>
        </thead>
        <tbody>
          {this.props.students.map((s) => (
            <StudentRow key={s.slno} student={s} />
          ))}
        </tbody>
      </table>
    );
  }
}

class StudentAddSubmit extends React.Component {
  state = { name: "", usn: "", tmarks: "" };

  handleSubmit = (e) => {
    e.preventDefault();
    if (!this.state.name || !this.state.usn || !this.state.tmarks) return;
    this.props.onAdd(this.state);
    this.setState({ name: "", usn: "", tmarks: "" });
  };

  render() {
    const { name, usn, tmarks } = this.state;
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => this.setState({ name: e.target.value })}
        />{" "}
        <input
          placeholder="USN"
          value={usn}
          onChange={(e) => this.setState({ usn: e.target.value })}
        />{" "}
        <input
          placeholder="Total Marks"
          value={tmarks}
          onChange={(e) => this.setState({ tmarks: e.target.value })}
        />{" "}
        <button type="submit">Add</button>
      </form>
    );
  }
}

class StudentListTable extends React.Component {
  state = { students: [] };

  componentDidMount() {
    setTimeout(() => this.setState({ students: initStudents }), 300);
  }

  handleAdd = (newStu) => {
    const nextStu = { ...newStu, slno: this.state.students.length + 1 };
    this.setState((prev) => ({ students: [...prev.students, nextStu] }));
  };

  render() {
    return (
      <>
        <StudentsTable students={this.state.students} />
        <br />
        <StudentAddSubmit onAdd={this.handleAdd} />
      </>
    );
  }
}

export default StudentListTable;