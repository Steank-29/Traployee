import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Grid,
  Card,
  CardContent,
  Tooltip,
  Snackbar,
  Alert,
  CircularProgress,
  InputAdornment,
  TablePagination,
  TableSortLabel,
  Fade,
  Grow,
  Backdrop,
  Divider,
  Stack,
  Badge,
  Fab,
  Modal,
  FormControl,
  InputLabel,
  Select,
  DialogContentText 
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Refresh as RefreshIcon,
  Search as SearchIcon,
  PersonAdd as PersonAddIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  Badge as BadgeIcon,
  Close as CloseIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Visibility as VisibilityIcon,
  PeopleAlt as PeopleAltIcon,
  TrendingUp as TrendingUpIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  LinkedIn as LinkedInIcon,
  GitHub as GitHubIcon,
  Twitter as TwitterIcon,
  Update as UpdateIcon,
  Info as InfoIcon,
  Settings as SettingsIcon ,
  CalendarMonth as CalendarIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { styled, alpha } from '@mui/material/styles';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Styled Components
const PageContainer = styled(motion.div)(({ theme }) => ({
  padding: theme.spacing(4),
  background: '#161614',
  minHeight: '100vh',
}));

const HeaderSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  flexWrap: 'wrap',
  gap: theme.spacing(2),
}));

const TitleSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Syne', sans-serif",
  fontWeight: 800,
  fontSize: 32,
  background: 'linear-gradient(135deg, #f0ede8 0%, #c8f55a 100%)',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  letterSpacing: '-0.5px',
}));

const Subtitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'DM Mono', monospace",
  fontSize: 12,
  color: '#888882',
  letterSpacing: 0.5,
}));

const StatCard = styled(motion.div)(({ theme }) => ({
  background: 'linear-gradient(135deg, #1a1a18 0%, #1e1e1c 100%)',
  border: '1px solid #2a2a28',
  borderRadius: 16,
  padding: theme.spacing(3),
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px)',
    borderColor: '#c8f55a',
    boxShadow: '0 8px 32px rgba(200, 245, 90, 0.1)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    background: 'linear-gradient(90deg, #c8f55a, #5ab4ff)',
    transform: 'scaleX(0)',
    transition: 'transform 0.3s ease',
  },
  '&:hover::before': {
    transform: 'scaleX(1)',
  },
}));

const GlassTable = styled(TableContainer)(({ theme }) => ({
  background: 'rgba(26, 26, 24, 0.8)',
  backdropFilter: 'blur(10px)',
  border: '1px solid #2a2a28',
  borderRadius: 16,
  overflow: 'hidden',
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  borderBottom: '1px solid #2a2a28',
  color: '#f0ede8',
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 500,
  padding: theme.spacing(1.5),
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  transition: 'all 0.2s ease',
  '&:hover': {
    background: 'rgba(200, 245, 90, 0.05)',
  },
}));

const FloatingButton = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: theme.spacing(4),
  right: theme.spacing(4),
  background: 'linear-gradient(135deg, #c8f55a 0%, #a8d540 100%)',
  color: '#111',
  width: 56,
  height: 56,
  boxShadow: '0 4px 20px rgba(200, 245, 90, 0.3)',
  '&:hover': {
    transform: 'scale(1.1)',
    boxShadow: '0 6px 24px rgba(200, 245, 90, 0.4)',
  },
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  zIndex: 1000,
}));

const PremiumDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    background: 'linear-gradient(135deg, #1a1a18 0%, #121210 100%)',
    border: '1px solid #2a2a28',
    borderRadius: 24,
    boxShadow: '0 24px 48px rgba(0, 0, 0, 0.5)',
    overflow: 'hidden',
    width: '100%',
    maxWidth: 900,
  },
}));

const DeleteDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    background: 'linear-gradient(135deg, #1a1a18 0%, #121210 100%)',
    border: '1px solid #ff5a5a',
    borderRadius: 24,
    boxShadow: '0 24px 48px rgba(255, 90, 90, 0.2)',
  },
}));

const PremiumTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    background: '#111110',
    transition: 'all 0.2s ease',
    '& fieldset': {
      borderColor: '#2a2a28',
      borderWidth: 1,
    },
    '&:hover fieldset': {
      borderColor: '#c8f55a',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#c8f55a',
      borderWidth: 2,
    },
  },
  '& .MuiInputLabel-root': {
    color: '#888882',
    '&.Mui-focused': {
      color: '#c8f55a',
    },
  },
  '& .MuiOutlinedInput-input': {
    color: '#f0ede8',
  },
}));

const DepartmentChip = styled(Chip)(({ theme, department }) => ({
  background: `linear-gradient(135deg, ${getDepartmentGradient(department)})`,
  color: '#111',
  fontWeight: 600,
  fontFamily: "'DM Mono', monospace",
  fontSize: 11,
  padding: '0 8px',
  height: 28,
  '& .MuiChip-label': {
    padding: '0 8px',
  },
}));

const PremiumButton = styled(Button)(({ theme }) => ({
  borderRadius: 12,
  padding: '10px 24px',
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 600,
  textTransform: 'none',
  transition: 'all 0.2s ease',
}));

const InfoRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(2),
  padding: theme.spacing(1.5),
  background: '#111110',
  borderRadius: 12,
  border: '1px solid #2a2a28',
  marginBottom: theme.spacing(1.5),
}));

const InfoLabel = styled(Typography)(({ theme }) => ({
  fontSize: 12,
  color: '#888882',
  fontFamily: "'DM Mono', monospace",
  minWidth: 100,
}));

const InfoValue = styled(Typography)(({ theme }) => ({
  fontSize: 14,
  color: '#f0ede8',
  fontWeight: 500,
  wordBreak: 'break-word',
  flex: 1,
}));

// Helper functions
function getDepartmentGradient(department) {
  const gradients = {
    'Engineering': '#5ab4ff, #3a94df',
    'Sales': '#c8f55a, #a8d540',
    'Marketing': '#ffb340, #df9320',
    'Human Resources': '#ff5a5a, #df3a3a',
    'Finance': '#5adf8c, #3abf6c',
    'Operations': '#a877ff, #8857df',
  };
  return gradients[department] || '#888882, #686862';
}

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('id');
  const [order, setOrder] = useState('asc');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [openProfileModal, setOpenProfileModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [employeeForm, setEmployeeForm] = useState({
    id: '',
    name: '',
    email: '',
    department: '',
    phone: '',
    position: '',
    location: '',
    joinDate: '',
    skills: '',
    bio: '',
  });

  const departments = [
    'Engineering',
    'Sales',
    'Marketing',
    'Human Resources',
    'Finance',
    'Operations',
  ];

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
  setLoading(true);
  try {
    const response = await api.get('/auth/employees');
    setEmployees(response.data || []);
    console.log('Fetched employees:', response.data); // Add this to debug
  } catch (error) {
    console.error('Error fetching employees:', error);
    showSnackbar('Failed to load employees', 'error');
  } finally {
    setLoading(false);
  }
};

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleOpenDialog = (employee = null) => {
    if (employee) {
      setEditingEmployee(employee);
      setEmployeeForm({
        id: employee.id,
        name: employee.name,
        email: employee.email,
        department: employee.department,
        phone: employee.phone || '',
        position: employee.position || '',
        location: employee.location || '',
        joinDate: employee.joinDate || '',
        skills: employee.skills || '',
        bio: employee.bio || '',
      });
    } else {
      setEditingEmployee(null);
      setEmployeeForm({
        id: '',
        name: '',
        email: '',
        department: '',
        phone: '',
        position: '',
        location: '',
        joinDate: '',
        skills: '',
        bio: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingEmployee(null);
  };

const handleSaveEmployee = async () => {
  if (!employeeForm.id || !employeeForm.name || !employeeForm.email || !employeeForm.department) {
    showSnackbar('Please fill in all required fields (ID, Name, Email, Department)', 'error');
    return;
  }

  try {
    // Prepare the data - ensure joinDate is a simple string
    const employeeData = {
      id: employeeForm.id,
      name: employeeForm.name,
      email: employeeForm.email,
      department: employeeForm.department,
      phone: employeeForm.phone || '',
      position: employeeForm.position || '',
      location: employeeForm.location || '',
      joinDate: employeeForm.joinDate || null,  // Send as string or null
      skills: employeeForm.skills || '',
      bio: employeeForm.bio || '',
      status: 'active'
    };

    console.log('Sending data:', employeeData); // Debug log

    if (editingEmployee) {
      await api.put(`/auth/employees/${editingEmployee.id}`, employeeData);
      showSnackbar('Employee updated successfully');
    } else {
      await api.post('/auth/register/employee', employeeData);
      showSnackbar('Employee created successfully');
    }
    handleCloseDialog();
    fetchEmployees();
  } catch (error) {
    console.error('Error saving employee:', error);
    console.error('Response data:', error.response?.data);
    showSnackbar(error.response?.data?.message || 'Failed to save employee', 'error');
  }
};

  const handleDeleteClick = (employee) => {
    setEmployeeToDelete(employee);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
  if (employeeToDelete) {
    try {
      await api.delete(`/auth/employees/${employeeToDelete.id}`);
      showSnackbar('Employee deleted successfully');
      
      // Close the delete dialog first
      setOpenDeleteDialog(false);
      setEmployeeToDelete(null);
      
      // Fetch fresh employee list from backend
      await fetchEmployees();
      
    } catch (error) {
      console.error('Delete error:', error);
      showSnackbar('Failed to delete employee', 'error');
      setOpenDeleteDialog(false);
      setEmployeeToDelete(null);
    }
  }
};

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = 
      emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.id?.toString().includes(searchTerm);
    
    const matchesDepartment = filterDepartment === 'all' || emp.department === filterDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    let aValue = a[orderBy];
    let bValue = b[orderBy];
    
    if (orderBy === 'id') {
      aValue = parseInt(aValue);
      bValue = parseInt(bValue);
    }
    
    if (order === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const paginatedEmployees = sortedEmployees.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const stats = {
    total: employees.length,
    departments: [...new Set(employees.map(emp => emp.department))].length,
    active: employees.filter(emp => emp.status !== 'inactive').length,
    newThisMonth: employees.filter(emp => {
      const joinDate = new Date(emp.joinDate || emp.createdAt);
      const now = new Date();
      return joinDate.getMonth() === now.getMonth() && joinDate.getFullYear() === now.getFullYear();
    }).length,
  };

  const statCards = [
    {
      title: 'Total Employees',
      value: stats.total,
      icon: <PeopleAltIcon sx={{ fontSize: 32 }} />,
      color: '#c8f55a',
      trend: '+12%',
    },
    {
      title: 'Departments',
      value: stats.departments,
      icon: <BusinessIcon sx={{ fontSize: 32 }} />,
      color: '#5ab4ff',
      trend: '+2',
    },
    {
      title: 'Active Staff',
      value: stats.active,
      icon: <CheckCircleIcon sx={{ fontSize: 32 }} />,
      color: '#5adf8c',
      trend: '96%',
    },
    {
      title: 'New Hires',
      value: stats.newThisMonth,
      icon: <PersonAddIcon sx={{ fontSize: 32 }} />,
      color: '#ffb340',
      trend: '+8',
    },
  ];

  const handleViewProfile = (employee) => {
    setSelectedEmployee(employee);
    setOpenProfileModal(true);
  };

  const formatValue = (value) => {
    return value && value !== '' ? value : 'N/A';
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress sx={{ color: '#c8f55a' }} />
      </Box>
    );
  }

  return (
    <PageContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header Section */}
      <HeaderSection>
        <TitleSection>
          <MainTitle>
            Employee Management
            <Badge
              badgeContent={stats.total}
              sx={{ ml: 2, '& .MuiBadge-badge': { bgcolor: '#c8f55a', color: '#111', fontSize: 14 } }}
            />
          </MainTitle>
          <Subtitle>
            Manage your workforce • {stats.active} active employees • {stats.departments} departments
          </Subtitle>
        </TitleSection>
        <Stack direction="row" spacing={2}>
          <PremiumButton
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{ background: 'linear-gradient(135deg, #c8f55a, #a8d540)', color: '#111' }}
          >
            Add Employee
          </PremiumButton>
        </Stack>
      </HeaderSection>


      {/* Stats Cards - Equal width 25% each */}

      <Grid container spacing={3} sx={{ mb: 4, width: '100%' }}>
        {statCards.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index} sx={{ flexBasis: '22%', maxWidth: '22%' }}>
            <StatCard
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              sx={{ height: '100%' }}
            >
              <Box sx={{ position: 'relative', width: '100%' }}>
                {/* Small Icon on top right */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -8,
                    right: -8,
                    bgcolor: alpha(stat.color, 0.15),
                    borderRadius: '50%',
                    width: 40,
                    height: 40,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: stat.color,
                  }}
                >
                  {stat.icon}
                </Box>
                
                {/* Content */}
                <Box>
                  <Typography variant="body2" color="#888882" gutterBottom>
                    {stat.title}
                  </Typography>
                  <Typography variant="h3" fontWeight="bold" color="#f0ede8" sx={{ mt: 1 }}>
                    {stat.value}
                  </Typography>
                  <Box display="flex" alignItems="center" gap={1} mt={2}>
                    <TrendingUpIcon sx={{ fontSize: 14, color: '#5adf8c' }} />
                    <Typography variant="caption" color="#5adf8c">
                      {stat.trend}
                    </Typography>
                    <Typography variant="caption" color="#888882">
                      vs last month
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </StatCard>
          </Grid>
        ))}
      </Grid>

{/* Filters and Search - Centered Container */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <Paper sx={{ 
          p: 2, 
          bgcolor: '#1a1a18', 
          border: '1px solid #2a2a28', 
          borderRadius: 3,
          width: '50%'
        }}>
          <Grid container spacing={2} alignItems="center">
            {/* Search Bar - 75% of container */}
            <Grid>
              <PremiumTextField
                fullWidth
                placeholder="Search by name, email, ID, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    height: 46,
                  },
                  width:"320px"
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#4a4a47' }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            
            {/* Department + Refresh - 25% of container */}
            <Grid >
              <Stack direction="row" spacing={1} alignItems="center">
                <FormControl fullWidth size="small">
                  <Select
                    value={filterDepartment}
                    onChange={(e) => setFilterDepartment(e.target.value)}
                    sx={{
                      borderRadius: 2,
                      height: 46,
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' },
                      '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#c8f55a' },
                      color: '#f0ede8',
                    }}
                  >
                    <MenuItem value="all">All Departments</MenuItem>
                    {departments.map(dept => (
                      <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                
                <Tooltip title="Refresh">
                  <IconButton
                    onClick={fetchEmployees}
                    sx={{
                      background: 'linear-gradient(135deg, #c8f55a, #a8d540)',
                      color: '#111',
                      width: 44,
                      height: 44,
                      '&:hover': {
                        background: 'linear-gradient(135deg, #c8f55a, #a8d540)',
                        opacity: 0.88,
                        transform: 'scale(1.05)',
                      },
                      transition: 'all 0.2s ease',
                      float:"right",
                      
                    }}
                  >
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      {/* Employees Table */}
      <GlassTable>
        <Table>
          <TableHead>
            <StyledTableRow sx={{ bgcolor: '#111110' }}>
              <StyledTableCell>
                <TableSortLabel
                  active={orderBy === 'id'}
                  direction={orderBy === 'id' ? order : 'asc'}
                  onClick={() => handleSort('id')}
                  sx={{ color: '#f0ede8', fontWeight: 600 }}
                >
                  ID
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell>
                <TableSortLabel
                  active={orderBy === 'name'}
                  direction={orderBy === 'name' ? order : 'asc'}
                  onClick={() => handleSort('name')}
                  sx={{ color: '#f0ede8', fontWeight: 600 }}
                >
                  Name
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell>
                <TableSortLabel
                  active={orderBy === 'email'}
                  direction={orderBy === 'email' ? order : 'asc'}
                  onClick={() => handleSort('email')}
                  sx={{ color: '#f0ede8', fontWeight: 600 }}
                >
                  Email
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell>
                <TableSortLabel
                  active={orderBy === 'department'}
                  direction={orderBy === 'department' ? order : 'asc'}
                  onClick={() => handleSort('department')}
                  sx={{ color: '#f0ede8', fontWeight: 600 }}
                >
                  Department
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell>
                <TableSortLabel
                  active={orderBy === 'phone'}
                  direction={orderBy === 'phone' ? order : 'asc'}
                  onClick={() => handleSort('phone')}
                  sx={{ color: '#f0ede8', fontWeight: 600 }}
                >
                  Phone
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell align="center">Actions</StyledTableCell>
            </StyledTableRow>
          </TableHead>
          <TableBody>
            {paginatedEmployees.length === 0 ? (
              <StyledTableRow>
                <StyledTableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                    <PeopleAltIcon sx={{ fontSize: 64, color: '#4a4a47' }} />
                    <Typography color="#888882">No employees found</Typography>
                    <PremiumButton
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={() => handleOpenDialog()}
                      sx={{ background: '#c8f55a', color: '#111' }}
                    >
                      Add your first employee
                    </PremiumButton>
                  </Box>
                </StyledTableCell>
              </StyledTableRow>
            ) : (
              paginatedEmployees.map((employee, index) => (
                <Grow in key={employee.id} timeout={300 + index * 50}>
                  <StyledTableRow>
                    <StyledTableCell>
                      <Chip
                        label={`#${employee.id}`}
                        size="small"
                        sx={{ bgcolor: '#2a2a28', color: '#c8f55a', fontFamily: "'DM Mono', monospace" }}
                      />
                    </StyledTableCell>
                    <StyledTableCell>
                      <Typography fontWeight={500} color="#f0ede8">
                        {employee.name}
                      </Typography>
                    </StyledTableCell>
                    <StyledTableCell>
                      <Typography variant="body2" color="#888882">
                        {employee.email}
                      </Typography>
                    </StyledTableCell>
                    <StyledTableCell>
                      <DepartmentChip
                        label={employee.department}
                        department={employee.department}
                      />
                    </StyledTableCell>
                    <StyledTableCell>
                      <Typography variant="body2" color="#888882">
                        {employee.phone || '-'}
                      </Typography>
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="View Profile">
                          <IconButton
                            size="small"
                            onClick={() => handleViewProfile(employee)}
                            sx={{ color: '#5ab4ff' }}
                          >
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton
                            size="small"
                            onClick={() => handleOpenDialog(employee)}
                            sx={{ color: '#c8f55a' }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            size="small"
                            onClick={() => handleDeleteClick(employee)}
                            sx={{ color: '#ff5a5a' }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </StyledTableCell>
                  </StyledTableRow>
                </Grow>
              ))
            )}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredEmployees.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, p) => setPage(p)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          sx={{
            color: '#f0ede8',
            borderTop: '1px solid #2a2a28',
            '& .MuiTablePagination-selectIcon': { color: '#888882' },
            '& .MuiIconButton-root': { color: '#888882' },
          }}
        />
      </GlassTable>

      {/* Floating Action Button */}
      <FloatingButton onClick={() => handleOpenDialog()} color="primary">
        <AddIcon />
      </FloatingButton>

            {/* Employee Form Dialog - Enhanced */}
      <Modal
        open={openDialog}
        onClose={handleCloseDialog}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 500 }}
      >
        <Fade in={openDialog}>
          <Box
  sx={{
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    maxWidth: 700,
    bgcolor: '#1a1a18',
    border: '1px solid #2a2a28',
    borderRadius: 4,
    boxShadow: '0 24px 48px rgba(0, 0, 0, 0.5)',
    maxHeight: '85vh',
    overflow: 'auto',
    scrollbarWidth: 'none', // For Firefox
    '&::-webkit-scrollbar': { 
      display: 'none' // For Chrome, Safari, Edge
    },
  }}
>
            {/* Header with Gradient Background */}
            <Box sx={{ 
              p: 6, 
              background: "black",
              borderBottom: '1px solid #2a2a28',
              position: 'sticky',
              top: 0,
              zIndex: 1,
            }}>
              <Box display="flex" justifyContent="center" alignItems="center">
                <Box textAlign="center">
                  <Typography 
                    variant="h4" 
                    sx={{
                      textTransform: "uppercase",
                      textDecoration: "underline",
                      textDecorationColor: "#c8f55a",
                      textDecorationThickness: "2px",
                      textUnderlineOffset: "12px",
                    }} 
                    fontWeight="bold" 
                    color="#f0ede8" 
                    fontFamily="'Syne', sans-serif"
                  >
                    {editingEmployee ? 'EDIT EMPLOYEE' : 'ADD NEW EMPLOYEE'}
                  </Typography>
                  <Typography variant="caption" color="#888882" sx={{ display: 'block', mt: 2 }}>
                    {editingEmployee ? 'Update employee information' : 'Fill in the details to create a new employee'}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box sx={{ p: 3 }}>
              {/* Employee ID */}
              <InfoRow>
                <InfoLabel>Employee ID *</InfoLabel>
                <InfoValue>
                  <PremiumTextField
                    fullWidth
                    value={employeeForm.id}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, id: e.target.value })}
                    required
                    placeholder="e.g., EMP001"
                    size="small"
                  />
                </InfoValue>
              </InfoRow>

              {/* Full Name */}
              <InfoRow>
                <InfoLabel>Full Name *</InfoLabel>
                <InfoValue>
                  <PremiumTextField
                    fullWidth
                    value={employeeForm.name}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, name: e.target.value })}
                    required
                    placeholder="e.g., John Doe"
                    size="small"
                  />
                </InfoValue>
              </InfoRow>

              {/* Email Address */}
              <InfoRow>
                <InfoLabel>Email Address *</InfoLabel>
                <InfoValue>
                  <PremiumTextField
                    fullWidth
                    type="email"
                    value={employeeForm.email}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, email: e.target.value })}
                    required
                    placeholder="john.doe@company.com"
                    size="small"
                  />
                </InfoValue>
              </InfoRow>

              {/* Phone Number */}
              <InfoRow>
                <InfoLabel>Phone Number</InfoLabel>
                <InfoValue>
                  <PremiumTextField
                    fullWidth
                    value={employeeForm.phone}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, phone: e.target.value })}
                    placeholder="+1 234 567 8900"
                    size="small"
                  />
                </InfoValue>
              </InfoRow>

              {/* Department */}
              <InfoRow>
                <InfoLabel>Department *</InfoLabel>
                <InfoValue>
                  <PremiumTextField
                    fullWidth
                    select
                    value={employeeForm.department}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, department: e.target.value })}
                    required
                    size="small"
                  >
                    {departments.map((dept) => (
                      <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                    ))}
                  </PremiumTextField>
                </InfoValue>
              </InfoRow>

              {/* Position */}
              <InfoRow>
                <InfoLabel>Position</InfoLabel>
                <InfoValue>
                  <PremiumTextField
                    fullWidth
                    value={employeeForm.position}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, position: e.target.value })}
                    placeholder="e.g., Senior Software Engineer"
                    size="small"
                  />
                </InfoValue>
              </InfoRow>

              {/* Location */}
              <InfoRow>
                <InfoLabel>Location</InfoLabel>
                <InfoValue>
                  <PremiumTextField
                    fullWidth
                    value={employeeForm.location}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, location: e.target.value })}
                    placeholder="City, Country"
                    size="small"
                  />
                </InfoValue>
              </InfoRow>

              {/* Join Date */}
              <InfoRow>
                <InfoLabel>Join Date</InfoLabel>
                <InfoValue>
                 <PremiumTextField
                fullWidth
                type="date"
                label="Join Date"
                value={employeeForm.joinDate || ''}
                onChange={(e) => setEmployeeForm({ ...employeeForm, joinDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
                />
                </InfoValue>
              </InfoRow>

              {/* Skills */}
              <InfoRow>
                <InfoLabel>Skills</InfoLabel>
                <InfoValue>
                  <PremiumTextField
                    fullWidth
                    value={employeeForm.skills}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, skills: e.target.value })}
                    placeholder="React, Node.js, Python, etc."
                    multiline
                    rows={2}
                    size="small"
                  />
                </InfoValue>
              </InfoRow>

              {/* Bio */}
              <InfoRow>
                <InfoLabel>Bio</InfoLabel>
                <InfoValue>
                  <PremiumTextField
                    fullWidth
                    value={employeeForm.bio}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, bio: e.target.value })}
                    placeholder="Brief description about the employee..."
                    multiline
                    rows={3}
                    size="small"
                  />
                </InfoValue>
              </InfoRow>
            </Box>

            <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2 }}>
              <Button onClick={handleCloseDialog} sx={{ color: '#888882' }}>
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={handleSaveEmployee}
                sx={{ background: '#c8f55a', color: '#111', '&:hover': { background: '#c8f55a', opacity: 0.88 } }}
              >
                {editingEmployee ? 'Update Employee' : 'Create Employee'}
              </Button>
            </DialogActions>
          </Box>
        </Fade>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <DeleteDialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ p: 3, bgcolor: '#111110', borderBottom: '1px solid #ff5a5a' }}>
          <Box display="flex" alignItems="center" gap={1}>
            <DeleteIcon sx={{ color: '#ff5a5a' }} />
            <Typography variant="h6" fontWeight={700} color="#f0ede8">
              Delete Employee
            </Typography>
          </Box>
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <DialogContentText sx={{ color: '#888882', textAlign: 'center', py: 2 }}>
            Are you sure you want to delete employee <strong style={{ color: '#ff5a5a' }}>"{employeeToDelete?.name}"</strong>?
            <br />
            <span style={{ fontSize: 12 }}>This action cannot be undone.</span>
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2 }}>
          <Button onClick={() => setOpenDeleteDialog(false)} sx={{ color: '#888882' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleDeleteConfirm}
            sx={{ background: '#ff5a5a', color: '#fff', '&:hover': { background: '#ff5a5a', opacity: 0.88 } }}
          >
            Delete
          </Button>
        </DialogActions>
      </DeleteDialog>

       {/* Profile Modal - Enhanced */}
      <Modal
        open={openProfileModal}
        onClose={() => setOpenProfileModal(false)}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 500 }}
      >
        <Fade in={openProfileModal}>
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '90%',
              maxWidth: 700,
              bgcolor: '#1a1a18',
              border: '1px solid #2a2a28',
              borderRadius: 4,
              boxShadow: '0 24px 48px rgba(0, 0, 0, 0.5)',
              maxHeight: '85vh',
              overflow: 'auto',
              scrollbarWidth: 'none', // For Firefox
              '&::-webkit-scrollbar': { 
                display: 'none' // For Chrome, Safari, Edge
              },
            }}
          >
            {selectedEmployee && (
              <>
                {/* Header with Gradient Background */}
                <Box sx={{ 
                  p: 6, 
                  background: "black",
                  borderBottom: '1px solid #2a2a28',
                  position: 'sticky',
                  top: 0,
                  zIndex: 1,
                }}>
                  <Box display="flex" justifyContent="center" alignItems="center">
                    <Box display="flex" alignItems="center" gap={2}>
                      <Box textAlign="center">
                        <Typography 
                          variant="h4" 
                          sx={{
                            textTransform: "uppercase",
                            textDecoration: "underline",
                            textDecorationColor: "#c8f55a",
                            textDecorationThickness: "2px",
                            textUnderlineOffset: "12px",
                          }} 
                          fontWeight="bold" 
                          color="#f0ede8" 
                          fontFamily="'Syne', sans-serif"
                        >
                          {formatValue(selectedEmployee.name)} Information card
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ p: 3 }}>
                  {/* Quick Info Chips */}
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 3 }}>
                    <Chip
                      icon={<BadgeIcon sx={{ fontSize: 16 }} />}
                      label={`ID: ${formatValue(selectedEmployee.id)}`}
                      size="small"
                      sx={{ bgcolor: '#2a2a28', color: '#c8f55a', fontFamily: "'DM Mono', monospace" }}
                    />
                    <Chip
                      icon={<BusinessIcon sx={{ fontSize: 16 }} />}
                      label={formatValue(selectedEmployee.department)}
                      size="small"
                      sx={{ bgcolor: '#2a2a28', color: '#5ab4ff', fontFamily: "'DM Mono', monospace" }}
                    />
                    {selectedEmployee.location && (
                      <Chip
                        icon={<LocationIcon sx={{ fontSize: 16 }} />}
                        label={formatValue(selectedEmployee.location)}
                        size="small"
                        sx={{ bgcolor: '#2a2a28', color: '#ffb340', fontFamily: "'DM Mono', monospace" }}
                      />
                    )}
                    {selectedEmployee.joinDate && (
                      <Chip
                        icon={<CalendarIcon sx={{ fontSize: 16 }} />}
                        label={formatValue(selectedEmployee.joinDate)}
                        size="small"
                        sx={{ bgcolor: '#2a2a28', color: '#5adf8c', fontFamily: "'DM Mono', monospace" }}
                      />
                    )}
                  </Stack>

                  <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />

                  {/* Contact Information */}
                  <Typography variant="subtitle2" sx={{mb:2}} color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace" display="flex" alignItems="center" gap={1}>
                    <EmailIcon sx={{ fontSize: 14 }} /> CONTACT INFORMATION
                  </Typography>
                  <InfoRow>
                    <InfoLabel>Email</InfoLabel>
                    <InfoValue>{formatValue(selectedEmployee.email)}</InfoValue>
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Phone</InfoLabel>
                    <InfoValue>{formatValue(selectedEmployee.phone)}</InfoValue>
                  </InfoRow>

                  <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />

                  {/* Professional Information */}
                  <Typography variant="subtitle2" sx={{mb:2}}  color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace" display="flex" alignItems="center" gap={1}>
                    <WorkIcon sx={{ fontSize: 14 }} /> PROFESSIONAL INFORMATION
                  </Typography>
                  <InfoRow>
                    <InfoLabel>Department</InfoLabel>
                    <InfoValue>{formatValue(selectedEmployee.department)}</InfoValue>
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Position</InfoLabel>
                    <InfoValue>{formatValue(selectedEmployee.position)}</InfoValue>
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Location</InfoLabel>
                    <InfoValue>{formatValue(selectedEmployee.location)}</InfoValue>
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Join Date</InfoLabel>
                    <InfoValue>{formatValue(selectedEmployee.joinDate)}</InfoValue>
                  </InfoRow>

                  <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />

                  {/* Skills & Bio */}
                  <Typography variant="subtitle2" sx={{mb:2}}  color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace" display="flex" alignItems="center" gap={1}>
                    <SchoolIcon sx={{ fontSize: 14 }} /> SKILLS & BIO
                  </Typography>
                  <InfoRow>
                    <InfoLabel>Skills</InfoLabel>
                    <InfoValue>
                      {selectedEmployee.skills ? (
                        <Stack direction="row" spacing={1} flexWrap="wrap">
                          {selectedEmployee.skills.split(',').map((skill, i) => (
                            <Chip
                              key={i}
                              label={skill.trim()}
                              size="small"
                              sx={{ bgcolor: '#2a2a28', color: '#c8f55a', fontSize: 12 }}
                            />
                          ))}
                        </Stack>
                      ) : 'N/A'}
                    </InfoValue>
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Bio</InfoLabel>
                    <InfoValue>{formatValue(selectedEmployee.bio)}</InfoValue>
                  </InfoRow>
                </Box>
              </>
            )}
          </Box>
        </Fade>
      </Modal>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          iconMapping={{
            success: <CheckCircleIcon fontSize="inherit" />,
            error: <CancelIcon fontSize="inherit" />,
          }}
          sx={{
            bgcolor: '#1a1a18',
            color: '#f0ede8',
            border: `1px solid ${snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a'}`,
            '& .MuiAlert-icon': {
              color: snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a',
            },
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default Employees;