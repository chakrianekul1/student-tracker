import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const [formData, setFormData] = useState({ name: '', rollNo: '', stdClass: '', section: '', contactDetails: '' });
    const [isEditing, setIsEditing] = useState(false);
    const [originalRollNo, setOriginalRollNo] = useState(null);
    const [sortBy, setSortBy] = useState('rollNo'); 

    const navigate = useNavigate();

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (!userInfo) navigate('/');
        else fetchStudents(search, sortBy);
    }, [navigate, sortBy]);

    const fetchStudents = async (searchTerm = '', sortMode = 'rollNo') => {
        try {
            const url = `http://localhost:3000/api/student?term=${searchTerm}&sortBy=${sortMode}`;
            const { data } = await axios.get(url);
            setStudents(data.data || []); 
        } catch (error) {
            if (error.response && error.response.status === 404) setStudents([]);
        }
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        fetchStudents(e.target.value, sortBy);
    };

    const handleEditClick = (student) => {
        setFormData({ name: student.name, rollNo: student.rollNo, stdClass: student.stdClass, section: student.section, contactDetails: student.contactDetails });
        setOriginalRollNo(student.rollNo);
        setIsEditing(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await axios.put('http://localhost:3000/api/student/update', { ...formData, originalRollNo: originalRollNo });
                alert("Student Updated Successfully!");
                setIsEditing(false);
                setOriginalRollNo(null);
            } else {
                await axios.post('http://localhost:3000/api/student/enroll', formData);
                alert("Student Added!");
            }
            setFormData({ name: '', rollNo: '', stdClass: '', section: '', contactDetails: '' });
            fetchStudents(search, sortBy); 
        } catch (error) {
            alert(error.response ? error.response.data.message : "Operation failed");
        }
    };

    const handleDelete = async (rollNo) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            try {
                await axios.delete('http://localhost:3000/api/student/delete', { data: { rollNo } });
                fetchStudents(search, sortBy);
            } catch (error) {
                alert("Error deleting student");
            }
        }
    };
    
    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/');
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1>Student Dashboard</h1>
                <button onClick={handleLogout} style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer' }}>Logout</button>
            </div>

            <div style={{ marginBottom: '20px', display: 'flex', gap: '20px', alignItems: 'center' }}>
                <input 
                    type="text" 
                    placeholder="Search by Name (or) Class (or) Roll No..." 
                    value={search} 
                    onChange={handleSearch} 
                    style={{ padding: '10px', flex: 1 }} 
                />
                
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center', backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}>
                    <strong>Sort By:</strong>
                    <label style={{ cursor: 'pointer' }}>
                        <input 
                            type="radio" 
                            name="sort" 
                            value="rollNo" 
                            checked={sortBy === 'rollNo'} 
                            onChange={(e) => setSortBy(e.target.value)} 
                        /> Roll No
                    </label>
                    <label style={{ cursor: 'pointer' }}>
                        <input 
                            type="radio" 
                            name="sort" 
                            value="class" 
                            checked={sortBy === 'class'} 
                            onChange={(e) => setSortBy(e.target.value)} 
                        /> Class & Section
                    </label>
                    <label style={{ cursor: 'pointer' }}>
                        <input 
                            type="radio" 
                            name="sort" 
                            value="date" 
                            checked={sortBy === 'date'} 
                            onChange={(e) => setSortBy(e.target.value)} 
                        /> New Joiners
                    </label>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
                <div style={{ flex: 1, padding: '20px', border: '1px solid #ccc', borderRadius: '8px', height: 'fit-content' }}>
                    <h3>{isEditing ? "Edit Student Details" : "Enroll New Student"}</h3>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <input placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required style={{padding: '8px'}} />
                        <input placeholder="Roll No" type="number" value={formData.rollNo} onChange={(e) => setFormData({...formData, rollNo: e.target.value})} required style={{padding: '8px'}} />
                        <input placeholder="Class" type="number" value={formData.stdClass} onChange={(e) => setFormData({...formData, stdClass: e.target.value})} required style={{padding: '8px'}} />
                        <input placeholder="Section" value={formData.section} onChange={(e) => setFormData({...formData, section: e.target.value})} required style={{padding: '8px'}} />
                        <input placeholder="Contact Details" value={formData.contactDetails} onChange={(e) => setFormData({...formData, contactDetails: e.target.value})} required style={{padding: '8px'}} />
                        
                        <button type="submit" style={{ padding: '10px', backgroundColor: isEditing ? '#ffc107' : '#007bff', color: isEditing ? 'black' : 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                            {isEditing ? "Update Student" : "Add Student"}
                        </button>
                        
                        {isEditing && (
                            <button type="button" onClick={() => { setIsEditing(false); setFormData({ name: '', rollNo: '', stdClass: '', section: '', contactDetails: '' }); setOriginalRollNo(null); }} style={{ padding: '5px', cursor: 'pointer' }}>
                                Cancel Edit
                            </button>
                        )}
                    </form>
                </div>

                <div style={{ flex: 2 }}>
                    <h3>Student Records</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f2f2f2', textAlign: 'left' }}>
                                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Roll No</th>
                                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Name</th>
                                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Class/Sec</th>
                                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Contact</th>
                                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.length > 0 ? (
                                students.map((student) => (
                                    <tr key={student._id}>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{student.rollNo}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{student.name}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{student.stdClass} - {student.section}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{student.contactDetails}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
                                            <button onClick={() => handleEditClick(student)} style={{ marginRight: '10px', color: 'blue', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold' }}>EDIT</button>
                                            <button onClick={() => handleDelete(student.rollNo)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold' }}>DELETE</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="5" style={{ padding: '20px', textAlign: 'center' }}>No students found</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;