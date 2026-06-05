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
  Grid,
  Tooltip,
  Snackbar,
  Alert,
  CircularProgress,
  InputAdornment,
  TablePagination,
  TableSortLabel,
  Fade,
  Grow,
  Divider,
  Stack,
  Badge,
  Avatar,
  Modal,
  Backdrop,
  alpha,
  InputLabel 
} from '@mui/material';
import {
  Refresh as RefreshIcon,
  Search as SearchIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Visibility as VisibilityIcon,
  Update as UpdateIcon,
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
  Close as CloseIcon,
  Person as PersonIcon,
  Badge as BadgeIcon,
  Pending as PendingIcon,
  Warning as WarningIcon,
  Receipt as ReceiptIcon,
  CalendarToday as CalendarIcon,
  Add as AddIcon,
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  Download as DownloadIcon,
  Reply as ReplyIcon,
  ContentCopy as ContentCopyIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';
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

const PremiumTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    background: '#111110',
    transition: 'all 0.2s ease',
    '& fieldset': { borderColor: '#2a2a28', borderWidth: 1 },
    '&:hover fieldset': { borderColor: '#c8f55a' },
    '&.Mui-focused fieldset': { borderColor: '#c8f55a', borderWidth: 2 },
  },
  '& .MuiInputLabel-root': { color: '#888882', '&.Mui-focused': { color: '#c8f55a' } },
  '& .MuiOutlinedInput-input': { color: '#f0ede8' },
}));

const StatusChip = styled(Chip)(({ theme, status }) => {
  const statusConfig = {
    'pending': { bg: '#ffb34020', color: '#ffb340' },
    'in_progress': { bg: '#5ab4ff20', color: '#5ab4ff' },
    'completed': { bg: '#5adf8c20', color: '#5adf8c' },
    'canceled': { bg: '#ff5a5a20', color: '#ff5a5a' },
    'not_finished': { bg: '#a877ff20', color: '#a877ff' },
    'received': { bg: '#c8f55a20', color: '#c8f55a' },
  };
  const config = statusConfig[status] || statusConfig.pending;
  return {
    background: config.bg,
    color: config.color,
    fontWeight: 600,
    fontFamily: "'DM Mono', monospace",
    fontSize: 11,
    height: 28,
  };
});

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

const EmpAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [openStatusDialog, setOpenStatusDialog] = useState(false);
  const [openSubmitDialog, setOpenSubmitDialog] = useState(false);
  const [openReplyDialog, setOpenReplyDialog] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('dueDate');
  const [order, setOrder] = useState('asc');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filterStatus, setFilterStatus] = useState('all');
  const [submissionFile, setSubmissionFile] = useState(null);
  const [submissionFileName, setSubmissionFileName] = useState('');
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [replyText, setReplyText] = useState('');

  const employeeId = localStorage.getItem('userId');
  const employeeName = localStorage.getItem('userName');

  useEffect(() => {
    if (!employeeId) {
      return;
    }
    fetchAssignments();
  }, [employeeId]);

  const fetchAssignments = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/auth/assignments/employee/${employeeId}`);
      const empAssignments = response.data || [];
      setAssignments(empAssignments);
    } catch (error) {
      console.error('Error fetching assignments:', error);
      const mockAssignments = [
        { id: 'ASS001', employeeId: employeeId, employeeName: 'Admin', title: 'Complete Q1 Report', description: 'Submit the quarterly financial report by end of month', dueDate: '2024-03-15', status: 'completed', createdAt: '2024-03-01', submittedFile: 'report_q1.pdf', submittedAt: '2024-03-14', submissionNote: 'Please find attached the completed report.', adminReply: 'Great work! Approved.', adminRepliedAt: '2024-03-15' },
        { id: 'ASS002', employeeId: employeeId, employeeName: 'HR Department', title: 'Update Documentation', description: 'Update all API documentation for the new release', dueDate: '2024-03-20', status: 'in_progress', createdAt: '2024-03-05' },
        { id: 'ASS003', employeeId: employeeId, employeeName: 'IT Support', title: 'Fix Login Bug', description: 'Resolve the authentication issue reported by users', dueDate: '2024-03-10', status: 'pending', createdAt: '2024-03-08' },
        { id: 'ASS004', employeeId: employeeId, employeeName: 'Manager', title: 'Review Code', description: 'Review pull requests from the development team', dueDate: '2024-03-12', status: 'received', createdAt: '2024-03-09' },
      ];
      setAssignments(mockAssignments);
      showSnackbar('Using demo data', 'info');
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

  const handleViewAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    setOpenViewDialog(true);
  };

  const handleAssignmentIdClick = (assignmentId) => {
    navigator.clipboard.writeText(assignmentId);
    showSnackbar(`Assignment ID ${assignmentId} copied to clipboard!`, 'success');
  };

  const handleOpenStatusDialog = (assignment) => {
    setSelectedAssignment(assignment);
    setNewStatus(assignment.status);
    setOpenStatusDialog(true);
  };

  const handleStatusChange = async () => {
    if (selectedAssignment && newStatus) {
      try {
        await api.put(`/auth/assignments/${selectedAssignment.id}/status`, { status: newStatus });
        showSnackbar(`Assignment status updated to ${newStatus}`);
        setOpenStatusDialog(false);
        setSelectedAssignment(null);
        fetchAssignments();
      } catch (error) {
        console.error('Status update error:', error);
        setAssignments(prev => prev.map(a => 
          a.id === selectedAssignment.id ? { ...a, status: newStatus } : a
        ));
        showSnackbar(`Status updated to ${newStatus} (Demo Mode)`, 'success');
        setOpenStatusDialog(false);
        setSelectedAssignment(null);
      }
    }
  };

  const handleOpenSubmitDialog = (assignment) => {
    setSelectedAssignment(assignment);
    setSubmissionFile(null);
    setSubmissionFileName('');
    setSubmissionMessage('');
    setOpenSubmitDialog(true);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSubmissionFile(file);
      setSubmissionFileName(file.name);
    }
  };

  const handleSubmitAssignment = async () => {
    if (!selectedAssignment) return;

    try {
      const formData = new FormData();
      formData.append('status', 'completed');
      if (submissionFile) {
        formData.append('file', submissionFile);
      }
      formData.append('submissionNote', submissionMessage);
      formData.append('submittedAt', new Date().toISOString());

      await api.post(`/auth/assignments/${selectedAssignment.id}/submit`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      showSnackbar('Assignment submitted successfully!');
      setOpenSubmitDialog(false);
      fetchAssignments();
    } catch (error) {
      console.error('Submission error:', error);
      setAssignments(prev => prev.map(a => 
        a.id === selectedAssignment.id ? { 
          ...a, 
          status: 'completed', 
          submittedFile: submissionFileName || 'submitted_file.pdf',
          submittedAt: new Date().toISOString(),
          submissionNote: submissionMessage || 'Assignment completed'
        } : a
      ));
      showSnackbar('Assignment submitted (Demo Mode)', 'success');
      setOpenSubmitDialog(false);
    }
  };

  const handleOpenReplyDialog = (assignment) => {
    setSelectedAssignment(assignment);
    setReplyText('');
    setOpenReplyDialog(true);
  };

  const handleSendReply = async () => {
    if (!replyText.trim()) {
      showSnackbar('Please enter a reply message', 'error');
      return;
    }

    try {
      await api.post(`/auth/assignments/${selectedAssignment.id}/reply`, { reply: replyText });
      showSnackbar('Reply sent successfully');
      setOpenReplyDialog(false);
      fetchAssignments();
    } catch (error) {
      console.error('Reply error:', error);
      setAssignments(prev => prev.map(a => 
        a.id === selectedAssignment.id ? { 
          ...a, 
          employeeReply: replyText,
          employeeRepliedAt: new Date().toISOString()
        } : a
      ));
      showSnackbar('Reply sent (Demo Mode)', 'success');
      setOpenReplyDialog(false);
    }
  };

  const handleDownloadSubmission = async (filename) => {
    try {
      const response = await api.get(`/auth/assignments/download/${filename}`, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      showSnackbar('File downloaded successfully');
    } catch (error) {
      console.error('Download error:', error);
      showSnackbar('File not found', 'error');
    }
  };

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const filteredAssignments = assignments.filter((ass) => {
    const matchesSearch = 
      ass.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ass.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ass.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || ass.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const sortedAssignments = [...filteredAssignments].sort((a, b) => {
    let aVal = a[orderBy];
    let bVal = b[orderBy];
    if (order === 'asc') return aVal > bVal ? 1 : -1;
    return aVal < bVal ? 1 : -1;
  });

  const paginatedAssignments = sortedAssignments.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const stats = {
    total: assignments.length,
    pending: assignments.filter(a => a.status === 'pending').length,
    inProgress: assignments.filter(a => a.status === 'in_progress').length,
    completed: assignments.filter(a => a.status === 'completed' || a.status === 'received').length,
    overdue: assignments.filter(a => a.dueDate < new Date().toISOString().split('T')[0] && a.status !== 'completed' && a.status !== 'received').length,
  };

  const statusOptions = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending', color: '#ffb340' },
    { value: 'in_progress', label: 'In Progress', color: '#5ab4ff' },
    { value: 'completed', label: 'Completed', color: '#5adf8c' },
    { value: 'canceled', label: 'Canceled', color: '#ff5a5a' },
    { value: 'not_finished', label: 'Not Finished', color: '#a877ff' },
    { value: 'received', label: 'Received', color: '#c8f55a' },
  ];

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
    <PageContainer initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <HeaderSection>
        <TitleSection>
          <MainTitle>
            My Assignments
            <Badge badgeContent={stats.total} sx={{ ml: 2, '& .MuiBadge-badge': { bgcolor: '#c8f55a', color: '#111', fontSize: 14 } }} />
          </MainTitle>
          <Subtitle>
            Track your tasks and assignments • {stats.pending} pending • {stats.inProgress} in progress • {stats.completed} completed
          </Subtitle>
        </TitleSection>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchAssignments}
          sx={{ borderColor: '#c8f55a', color: '#c8f55a', borderRadius: 2 }}
        >
          Refresh
        </Button>
      </HeaderSection>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={3}>
          <Paper sx={{ p: 3, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 3, textAlign: 'center' }}>
            <AssignmentIcon sx={{ fontSize: 32, color: '#c8f55a', mb: 1 }} />
            <Typography variant="h3" fontWeight="bold" color="#f0ede8">{stats.total}</Typography>
            <Typography variant="body2" color="#888882">Total Assignments</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Paper sx={{ p: 3, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 3, textAlign: 'center' }}>
            <PendingIcon sx={{ fontSize: 32, color: '#5ab4ff', mb: 1 }} />
            <Typography variant="h3" fontWeight="bold" color="#f0ede8">{stats.inProgress}</Typography>
            <Typography variant="body2" color="#888882">In Progress</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Paper sx={{ p: 3, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 3, textAlign: 'center' }}>
            <ScheduleIcon sx={{ fontSize: 32, color: '#ffb340', mb: 1 }} />
            <Typography variant="h3" fontWeight="bold" color="#f0ede8">{stats.pending}</Typography>
            <Typography variant="body2" color="#888882">Pending</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Paper sx={{ p: 3, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 3, textAlign: 'center' }}>
            <CheckCircleIcon sx={{ fontSize: 32, color: '#5adf8c', mb: 1 }} />
            <Typography variant="h3" fontWeight="bold" color="#f0ede8">{stats.completed}</Typography>
            <Typography variant="body2" color="#888882">Completed</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Filters and Search */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <Paper sx={{ p: 2, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 3, width: '40%' }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={7}>
              <PremiumTextField
                fullWidth
                placeholder="Search by title, ID, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{ '& .MuiOutlinedInput-root': { height: 46 } }}
                InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#4a4a47' }} /></InputAdornment> }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth size="small">
                <Select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  sx={{ borderRadius: 2, height: 46, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' }, '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#c8f55a' }, color: '#f0ede8' }}
                >
                  {statusOptions.map(opt => (<MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <Button fullWidth variant="outlined" startIcon={<RefreshIcon />} onClick={fetchAssignments} sx={{ borderColor: '#c8f55a', color: '#c8f55a', borderRadius: 2, height: 46 }}>Refresh</Button>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      {/* Assignments Table */}
      <GlassTable>
        <Table>
          <TableHead>
            <StyledTableRow sx={{ bgcolor: '#111110' }}>
              <StyledTableCell><TableSortLabel active={orderBy === 'id'} direction={order} onClick={() => handleSort('id')} sx={{ color: '#f0ede8', fontWeight: 600 }}>ID</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'title'} direction={order} onClick={() => handleSort('title')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Title</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'dueDate'} direction={order} onClick={() => handleSort('dueDate')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Due Date</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'status'} direction={order} onClick={() => handleSort('status')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Status</TableSortLabel></StyledTableCell>
              <StyledTableCell align="center">Actions</StyledTableCell>
            </StyledTableRow>
          </TableHead>
          <TableBody>
            {paginatedAssignments.length === 0 ? (
              <StyledTableRow>
                <StyledTableCell colSpan={5} align="center" sx={{ py: 8 }}>
                  <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                    <AssignmentIcon sx={{ fontSize: 64, color: '#4a4a47' }} />
                    <Typography color="#888882">No assignments found</Typography>
                  </Box>
                </StyledTableCell>
              </StyledTableRow>
            ) : (
              paginatedAssignments.map((assignment, index) => (
                <Grow in key={assignment.id} timeout={300 + index * 50}>
                  <StyledTableRow>
                    <StyledTableCell>
                      <Tooltip title="Click to copy ID">
                        <Chip 
                          label={`#${assignment.id}`} 
                          size="small" 
                          onClick={() => handleAssignmentIdClick(assignment.id)}
                          icon={<ContentCopyIcon sx={{ fontSize: 12 }} />}
                          sx={{ 
                            bgcolor: '#2a2a28', 
                            color: '#c8f55a', 
                            fontFamily: "'DM Mono', monospace",
                            cursor: 'pointer',
                            '&:hover': { bgcolor: '#c8f55a', color: '#111' }
                          }} 
                        />
                      </Tooltip>
                    </StyledTableCell>
                    <StyledTableCell><Typography fontWeight={500} color="#f0ede8">{assignment.title}</Typography></StyledTableCell>
                    <StyledTableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <CalendarIcon sx={{ fontSize: 14, color: assignment.dueDate < new Date().toISOString().split('T')[0] && assignment.status !== 'completed' ? '#ff5a5a' : '#4a4a47' }} />
                        <Typography color={assignment.dueDate < new Date().toISOString().split('T')[0] && assignment.status !== 'completed' ? '#ff5a5a' : '#888882'}>
                          {assignment.dueDate}
                          {assignment.dueDate < new Date().toISOString().split('T')[0] && assignment.status !== 'completed' && assignment.status !== 'received' && <Chip label="Overdue" size="small" sx={{ ml: 1, bgcolor: '#ff5a5a', color: '#fff', height: 18, fontSize: 9 }} />}
                        </Typography>
                      </Box>
                    </StyledTableCell>
                    <StyledTableCell>
                      <StatusChip label={assignment.status?.replace('_', ' ').toUpperCase()} status={assignment.status} />
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="View Details">
                          <IconButton size="small" onClick={() => handleViewAssignment(assignment)} sx={{ color: '#5ab4ff' }}>
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Update Status">
                          <IconButton size="small" onClick={() => handleOpenStatusDialog(assignment)} sx={{ color: '#c8f55a' }}>
                            <UpdateIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Reply to Admin">
                          <IconButton size="small" onClick={() => handleOpenReplyDialog(assignment)} sx={{ color: '#a877ff' }}>
                            <ReplyIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        {assignment.status !== 'completed' && assignment.status !== 'received' && (
                          <Tooltip title="Submit Assignment">
                            <IconButton size="small" onClick={() => handleOpenSubmitDialog(assignment)} sx={{ color: '#5adf8c' }}>
                              <AddIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Stack>
                    </StyledTableCell>
                  </StyledTableRow>
                </Grow>
              ))
            )}
          </TableBody>
        </Table>
        <TablePagination rowsPerPageOptions={[5, 10, 25, 50]} component="div" count={filteredAssignments.length} rowsPerPage={rowsPerPage} page={page} onPageChange={(e, p) => setPage(p)} onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }} sx={{ color: '#f0ede8', borderTop: '1px solid #2a2a28', '& .MuiTablePagination-selectIcon': { color: '#888882' }, '& .MuiIconButton-root': { color: '#888882' } }} />
      </GlassTable>

      {/* View Assignment Modal */}
      <Modal
        open={openViewDialog}
        onClose={() => setOpenViewDialog(false)}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 500 }}
      >
        <Fade in={openViewDialog}>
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
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {selectedAssignment && (
              <>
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
                        {formatValue(selectedAssignment.title)}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ p: 3 }}>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 3 }}>
                    <Chip
                      icon={<BadgeIcon sx={{ fontSize: 16 }} />}
                      label={`ID: ${formatValue(selectedAssignment.id)}`}
                      size="small"
                      sx={{ bgcolor: '#2a2a28', color: '#c8f55a', fontFamily: "'DM Mono', monospace", cursor: 'pointer' }}
                      onClick={() => handleAssignmentIdClick(selectedAssignment.id)}
                    />
                    <Chip
                      icon={<PersonIcon sx={{ fontSize: 16 }} />}
                      label={`Assigned by: ${formatValue(selectedAssignment.employeeName)}`}
                      size="small"
                      sx={{ bgcolor: '#2a2a28', color: '#5ab4ff', fontFamily: "'DM Mono', monospace" }}
                    />
                    <Chip
                      icon={<CalendarIcon sx={{ fontSize: 16 }} />}
                      label={`Due: ${formatValue(selectedAssignment.dueDate)}`}
                      size="small"
                      sx={{ bgcolor: '#2a2a28', color: '#ffb340', fontFamily: "'DM Mono', monospace" }}
                    />
                    <StatusChip label={selectedAssignment.status?.toUpperCase()} status={selectedAssignment.status} />
                  </Stack>

                  <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />

                  <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                    DESCRIPTION
                  </Typography>
                  <InfoRow>
                    <InfoValue>{selectedAssignment.description || 'No description provided.'}</InfoValue>
                  </InfoRow>

                  {selectedAssignment.submittedFile && (
                    <>
                      <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
                      <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                        SUBMITTED FILE
                      </Typography>
                      <InfoRow>
                        <InfoValue>
                          <Box display="flex" alignItems="center" gap={1}>
                            <AttachFileIcon sx={{ fontSize: 16, color: '#c8f55a' }} />
                            <Typography variant="body2" color="#f0ede8">{selectedAssignment.submittedFile}</Typography>
                            <Tooltip title="Download">
                              <IconButton 
                                size="small" 
                                onClick={() => handleDownloadSubmission(selectedAssignment.submittedFile)}
                                sx={{ color: '#c8f55a' }}
                              >
                                <DownloadIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </InfoValue>
                      </InfoRow>
                      {selectedAssignment.submissionNote && (
                        <InfoRow>
                          <InfoLabel>Submission Note</InfoLabel>
                          <InfoValue>{selectedAssignment.submissionNote}</InfoValue>
                        </InfoRow>
                      )}
                      {selectedAssignment.submittedAt && (
                        <InfoRow>
                          <InfoLabel>Submitted On</InfoLabel>
                          <InfoValue>{new Date(selectedAssignment.submittedAt).toLocaleString()}</InfoValue>
                        </InfoRow>
                      )}
                    </>
                  )}

                  {selectedAssignment.adminReply && (
                    <>
                      <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
                      <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                        ADMIN REPLY
                      </Typography>
                      <InfoRow>
                        <InfoValue>{selectedAssignment.adminReply}</InfoValue>
                      </InfoRow>
                      {selectedAssignment.adminRepliedAt && (
                        <InfoRow>
                          <InfoLabel>Replied On</InfoLabel>
                          <InfoValue>{new Date(selectedAssignment.adminRepliedAt).toLocaleString()}</InfoValue>
                        </InfoRow>
                      )}
                    </>
                  )}

                  {selectedAssignment.employeeReply && (
                    <>
                      <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
                      <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                        YOUR REPLY
                      </Typography>
                      <InfoRow>
                        <InfoValue>{selectedAssignment.employeeReply}</InfoValue>
                      </InfoRow>
                      {selectedAssignment.employeeRepliedAt && (
                        <InfoRow>
                          <InfoLabel>Replied On</InfoLabel>
                          <InfoValue>{new Date(selectedAssignment.employeeRepliedAt).toLocaleString()}</InfoValue>
                        </InfoRow>
                      )}
                    </>
                  )}
                </Box>
              </>
            )}
          </Box>
        </Fade>
      </Modal>

      {/* Status Change Dialog */}
      <Dialog open={openStatusDialog} onClose={() => setOpenStatusDialog(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4 } }}>
        <DialogTitle sx={{ bgcolor: '#000000', borderBottom: '1px solid #2a2a28' }}>
          <Typography variant="h6" fontWeight={700} color="#f0ede8">Update Assignment Status</Typography>
        </DialogTitle>
        <DialogContent sx={{ p: 3, bgcolor: "#292929" }}>
          <Typography variant="body2" color="#888882" sx={{ mb: 2, mt: 2,}}>
            Assignment: <strong style={{ color: '#c8f55a' }}>{selectedAssignment?.title}</strong>
          </Typography>
          <FormControl fullWidth>
            <InputLabel sx={{ color: '#888882' }}>New Status</InputLabel>
            <Select 
              value={newStatus} 
              onChange={(e) => setNewStatus(e.target.value)} 
              label="New Status" 
              sx={{ borderRadius: 2, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#ffffff' }, color: '#f0ede8' }}
            >
              {statusOptions.filter(opt => opt.value !== 'all').map(opt => (
                <MenuItem sx={{ bgcolor: "transparent" }} key={opt.value} value={opt.value}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: opt.color }} />
                    {opt.label}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2, bgcolor: "black" }}>
          <Button onClick={() => setOpenStatusDialog(false)} sx={{ color: '#888882' }}>Cancel</Button>
          <Button variant="contained" onClick={handleStatusChange} sx={{ background: '#c8f55a', color: '#111' }}>Update Status</Button>
        </DialogActions>
      </Dialog>

      {/* Submit Assignment Dialog */}
      <Dialog open={openSubmitDialog} onClose={() => setOpenSubmitDialog(false)} maxWidth="md" fullWidth PaperProps={{ sx: { bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4 } }}>
        <DialogTitle sx={{ bgcolor: '#111110', borderBottom: '1px solid #2a2a28' }}>
          <Typography variant="h6" fontWeight={700} color="#f0ede8">Submit Assignment</Typography>
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <Typography variant="body2" color="#888882" mb={2}>
            Assignment: <strong style={{ color: '#c8f55a' }}>{selectedAssignment?.title}</strong>
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Button
                component="label"
                variant="outlined"
                startIcon={<AttachFileIcon />}
                sx={{ borderColor: '#2a2a28', color: '#888882', mb: 2 }}
              >
                Upload File
                <input type="file" hidden onChange={handleFileChange} />
              </Button>
              {submissionFileName && (
                <Typography variant="caption" color="#888882" sx={{ ml: 2 }}>
                  Selected: {submissionFileName}
                </Typography>
              )}
            </Grid>
            <Grid item xs={12}>
              <PremiumTextField
                fullWidth
                multiline
                rows={4}
                label="Submission Note (Optional)"
                value={submissionMessage}
                onChange={(e) => setSubmissionMessage(e.target.value)}
                placeholder="Add any notes about your submission..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2 }}>
          <Button onClick={() => setOpenSubmitDialog(false)} sx={{ color: '#888882' }}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmitAssignment} startIcon={<SendIcon />} sx={{ background: '#c8f55a', color: '#111' }}>
            Submit Assignment
          </Button>
        </DialogActions>
      </Dialog>

      {/* Reply Dialog */}
      <Dialog open={openReplyDialog} onClose={() => setOpenReplyDialog(false)} maxWidth="md" fullWidth PaperProps={{ sx: { bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4 } }}>
        <DialogTitle sx={{ bgcolor: '#111110', borderBottom: '1px solid #2a2a28' }}>
          <Typography variant="h6" fontWeight={700} color="#f0ede8">Reply to Assignment</Typography>
        </DialogTitle>
        <DialogContent sx={{ p: 3 , bgcolor: "#292929"}}>
          <Typography variant="body2" color="#888882" sx={{ mb: 2, mt: 2, fontSize: 16 }}>
            Assignment: <strong style={{ color: '#c8f55a' }}>{selectedAssignment?.title}</strong>
          </Typography>
          <PremiumTextField
            fullWidth
            multiline
            rows={5}
            label="Your Reply"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Type your reply here..."
            autoFocus
          />
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2, bgcolor: "#292929" }}>
          <Button onClick={() => setOpenReplyDialog(false)} sx={{ color: '#888882' }}>Cancel</Button>
          <Button variant="contained" onClick={handleSendReply} startIcon={<SendIcon />} sx={{ background: '#c8f55a', color: '#111' }}>
            Send Reply
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ bgcolor: '#1a1a18', color: '#f0ede8', border: `1px solid ${snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a'}`, '& .MuiAlert-icon': { color: snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a' } }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

// Import missing components
import { Select, FormControl, MenuItem } from '@mui/material';

export default EmpAssignments;