import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', userName: '', email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/api/admin/register', formData);
            alert("Registration Successful! Please Login.");
            navigate('/');
        } catch (err) {
            setError(err.response ? err.response.data.message : "Something went wrong");
        }
    };

    return (
        <div style={styles.container}>
            <h2>Admin Register</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit} style={styles.form}>
                <input name="name" placeholder="Full Name" onChange={handleChange} style={styles.input} required />
                <input name="userName" placeholder="Username" onChange={handleChange} style={styles.input} required />
                <input name="email" type="email" placeholder="Email" onChange={handleChange} style={styles.input} required />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} style={styles.input} required />
                <button type="submit" style={styles.button}>Register</button>
            </form>
            <p>Already have an account? <Link to="/">Login here</Link></p>
        </div>
    );
};

const styles = {
    container: { maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px' },
    input: { padding: '10px', fontSize: '16px' },
    button: { padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer', fontSize: '16px' }
};

export default Register;