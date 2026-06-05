import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  Alert,
  Divider,
  alpha,
  IconButton,
  InputAdornment,
} from '@mui/material';
import {
  Person,
  Lock,
  Work,
  AdminPanelSettings,
  Visibility,
  VisibilityOff,
  Login as LoginIcon,
  Copyright,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import axios from 'axios';

// Configure axios base URL
const API_BASE_URL = 'http://localhost:8080/api';
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const Login = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('employee');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    password: '',
    name: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUserTypeChange = (event, newType) => {
    if (newType !== null) {
      setUserType(newType);
      setError('');
      setFormData({
        id: '',
        password: '',
        name: '',
      });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        id: formData.id,
        userType: userType,
      };

      if (userType === 'admin') {
        payload.password = formData.password;
      } else {
        payload.name = formData.name;
      }

      console.log('Sending login request:', payload);

      const response = await api.post('/auth/login', payload);

      console.log('Login response:', response.data);

      if (response.data.success) {
        localStorage.setItem('userType', response.data.userType);
        localStorage.setItem('userName', response.data.data.fullname || response.data.data.name || response.data.data.username);
        
        if (response.data.userType === 'admin') {
          localStorage.setItem('adminId', response.data.data.id);
          localStorage.setItem('adminUsername', response.data.data.username);
          localStorage.setItem('adminFullname', response.data.data.fullname);
          localStorage.setItem('adminEmail', response.data.data.email);
          localStorage.setItem('adminRole', response.data.data.role);
          if (response.data.data.image) {
            localStorage.setItem('adminImage', response.data.data.image);
          }
          
          console.log('Admin login successful, redirecting...');
          navigate('/admin/dashboard');
        } else {
          localStorage.setItem('userId', response.data.data.id);
          localStorage.setItem('userEmail', response.data.data.email);
          localStorage.setItem('userDepartment', response.data.data.department);
          localStorage.setItem('totalSessions', response.data.data.totalSessions);
          localStorage.setItem('totalTime', response.data.data.totalTime);
          
          console.log('Employee login successful, redirecting...');
          navigate('/employee');
        }
      } else {
        setError(response.data.message || 'Login failed. Please try again.');
      }
    } catch (err) {
      console.error('Login error:', err);
      if (err.code === 'ERR_NETWORK') {
        setError('Cannot connect to server. Please make sure the backend is running on port 8080.');
      } else if (err.response) {
        setError(err.response.data?.message || 'Server error. Please try again later.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #161614 0%, #1a1a18 100%)',
      }}
    >
      <Container maxWidth="sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Paper
            elevation={24}
            sx={{
              p: 4,
              borderRadius: 3,
              background: '#1a1a18',
              border: '1px solid #2a2a28',
              backdropFilter: 'blur(10px)',
            }}
          >
            {/* Logo & Title */}
            <Box textAlign="center" mb={4}>
              <Box
                component="img"
                src="/logo.png"
                alt="Traployee"
                sx={{
                  width: 80,
                  height: 80,
                  mb: 2,
                  borderRadius: '50%',
                  border: `2px solid #c8f55a`,
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23c8f55a"/%3E%3Ctext x="50" y="67" font-size="50" text-anchor="middle" fill="%23111110"%3ET%3C/text%3E%3C/svg%3E';
                }}
              />
              <Typography 
                variant="h4" 
                fontWeight="bold" 
                gutterBottom
                sx={{
                  fontFamily: "'Syne', sans-serif",
                  background: 'linear-gradient(135deg, #f0ede8 0%, #c8f55a 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Traployee
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  mt: 1, 
                  mb: 2,
                  fontFamily: "'DM Mono', monospace",
                  color: '#888882',
                  fontSize: 12,
                }}
              >
                Employee Monitoring System
              </Typography>
            </Box>

            {/* User Type Toggle */}
            <ToggleButtonGroup
              value={userType}
              exclusive
              onChange={handleUserTypeChange}
              fullWidth
              sx={{ mb: 2 }}
            >
              <ToggleButton 
                value="employee" 
                sx={{ 
                  py: 1.5,
                  color: '#888882',
                  borderColor: '#2a2a28',
                  '&.Mui-selected': {
                    background: alpha('#c8f55a', 0.1),
                    color: '#c8f55a',
                    borderColor: '#c8f55a',
                  }
                }}
              >
                <Person sx={{ mr: 1, fontSize: 20 }} /> Employee
              </ToggleButton>
              <ToggleButton 
                value="admin" 
                sx={{ 
                  py: 1.5,
                  color: '#888882',
                  borderColor: '#2a2a28',
                  '&.Mui-selected': {
                    background: alpha('#c8f55a', 0.1),
                    color: '#c8f55a',
                    borderColor: '#c8f55a',
                  }
                }}
              >
                <AdminPanelSettings sx={{ mr: 1, fontSize: 20 }} /> Admin
              </ToggleButton>
            </ToggleButtonGroup>

            {/* Error Message */}
            {error && (
              <Alert 
                severity="error" 
                sx={{ 
                  mb: 3,
                  bgcolor: alpha('#ff5a5a', 0.1),
                  color: '#ff5a5a',
                  '& .MuiAlert-icon': { color: '#ff5a5a' },
                  border: '1px solid #ff5a5a',
                }}
              >
                {error}
              </Alert>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit}>
              {userType === 'employee' ? (
                <>
                  <TextField
                    fullWidth
                    label="Employee ID"
                    name="id"
                    value={formData.id}
                    onChange={handleChange}
                    margin="normal"
                    required
                    placeholder="EMP001"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#f0ede8',
                        '& fieldset': { borderColor: '#2a2a28' },
                        '&:hover fieldset': { borderColor: '#c8f55a' },
                        '&.Mui-focused fieldset': { borderColor: '#c8f55a' },
                      },
                      '& .MuiInputLabel-root': { color: '#888882' },
                      '& .MuiInputLabel-root.Mui-focused': { color: '#c8f55a' },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Work sx={{ color: '#c8f55a' }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    margin="normal"
                    required
                    placeholder="John Doe"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#f0ede8',
                        '& fieldset': { borderColor: '#2a2a28' },
                        '&:hover fieldset': { borderColor: '#c8f55a' },
                        '&.Mui-focused fieldset': { borderColor: '#c8f55a' },
                      },
                      '& .MuiInputLabel-root': { color: '#888882' },
                      '& .MuiInputLabel-root.Mui-focused': { color: '#c8f55a' },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person sx={{ color: '#c8f55a' }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </>
              ) : (
                <>
                  <TextField
                    fullWidth
                    label="Username"
                    name="id"
                    value={formData.id}
                    onChange={handleChange}
                    margin="normal"
                    required
                    placeholder="admin"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#f0ede8',
                        '& fieldset': { borderColor: '#2a2a28' },
                        '&:hover fieldset': { borderColor: '#c8f55a' },
                        '&.Mui-focused fieldset': { borderColor: '#c8f55a' },
                      },
                      '& .MuiInputLabel-root': { color: '#888882' },
                      '& .MuiInputLabel-root.Mui-focused': { color: '#c8f55a' },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <AdminPanelSettings sx={{ color: '#c8f55a' }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <TextField
                    fullWidth
                    type={showPassword ? 'text' : 'password'}
                    label="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    margin="normal"
                    required
                    placeholder="••••••••••••"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#f0ede8',
                        '& fieldset': { borderColor: '#2a2a28' },
                        '&:hover fieldset': { borderColor: '#c8f55a' },
                        '&.Mui-focused fieldset': { borderColor: '#c8f55a' },
                      },
                      '& .MuiInputLabel-root': { color: '#888882' },
                      '& .MuiInputLabel-root.Mui-focused': { color: '#c8f55a' },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: '#c8f55a' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={handleClickShowPassword} edge="end" sx={{ color: '#888882' }}>
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </>
              )}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                startIcon={<LoginIcon />}
                sx={{ 
                  mt: 4, 
                  mb: 3, 
                  py: 1.5,
                  background: 'linear-gradient(135deg, #c8f55a, #a8d540)',
                  color: '#111',
                  fontWeight: 600,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #c8f55a, #a8d540)',
                    opacity: 0.88,
                  },
                  '&.Mui-disabled': {
                    background: '#2a2a28',
                    color: '#888882',
                  }
                }}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />

            {/* Footer */}
            <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: '#888882',
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 10,
                }}
              >
                <Copyright sx={{ fontSize: 14, color: '#888882', mb: -0.4 }} /> {currentYear} Traployee System. All rights reserved.
              </Typography>
            </Box>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Login;