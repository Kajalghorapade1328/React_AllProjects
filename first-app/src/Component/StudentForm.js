import React, { useState } from 'react';

const StudentForm = () => {
  // Initialize state using an object
  const [studentInfo, setStudentInfo] = useState({
    rollno: '',
    name: '',
    address: '',
  });

  // Update state based on input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    // Use spread operator to retain previous state and update only the necessary field
    setStudentInfo((prevStudentInfo) => ({
      ...prevStudentInfo,
      [name]: value,
    }));
  };

  return (
    <div>
      <label>
        Roll No:
        <input
          type="text"
          name="rollno"
          value={studentInfo.rollno}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        Name:
        <input
          type="text"
          name="name"
          value={studentInfo.name}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        Address:
        <input
          type="text"
          name="address"
          value={studentInfo.address}
          onChange={handleChange}
        />
      </label>
      <br />
      <p>Roll No: {studentInfo.rollno}</p>
      <p>Name: {studentInfo.name}</p>
      <p>Address: {studentInfo.address}</p>
    </div>
  );
};

export default StudentForm;
