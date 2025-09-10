import React, { useState } from 'react';

const Student = () => {
  // Initialize state using an object
  const [studentInfo, setStudentInfo] = useState({
    rollno: '',
    name: '',
    address: '',
  });

  // Function to update state
  const updateStudentInfo = (field, value) => {
    setStudentInfo({
      ...studentInfo,
      [field]: value,
    });
  };

  return (
    <div>
      <h2>Student Information</h2>
      <form>
        <label>
          Roll No:
          <input
            type="text"
            value={studentInfo.rollno}
            onChange={(e) => updateStudentInfo('rollno', e.target.value)}
          />
        </label>
        <br />
        <label>
          Name:
          <input
            type="text"
            value={studentInfo.name}
            onChange={(e) => updateStudentInfo('name', e.target.value)}
          />
        </label>
        <br />
        <label>
          Address:
          <input
            type="text"
            value={studentInfo.address}
            onChange={(e) => updateStudentInfo('address', e.target.value)}
          />
        </label>
      </form>

      <div>
        <h3>Student Details:</h3>
        <p>Roll No: {studentInfo.rollno}</p>
        <p>Name: {studentInfo.name}</p>
        <p>Address: {studentInfo.address}</p>
      </div>
    </div>
  );
};

export default Student;
