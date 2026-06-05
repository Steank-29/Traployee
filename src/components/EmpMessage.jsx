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
} from '@mui/material';
import {
  Refresh as RefreshIcon,
  Search as SearchIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Visibility as VisibilityIcon,
  Reply as ReplyIcon,
  Markunread as MarkunreadIcon,
  MarkEmailRead as MarkEmailReadIcon,
  Schedule as ScheduleIcon,
  AttachFile as AttachFileIcon,
  Close as CloseIcon,
  Send as SendIcon,
  Email as EmailIcon,
  Download as DownloadIcon,
  Person as PersonIcon,
  Badge as BadgeIcon,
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
    'sent': { bg: '#5adf8c20', color: '#5adf8c' },
    'delivered': { bg: '#5ab4ff20', color: '#5ab4ff' },
    'read': { bg: '#c8f55a20', color: '#c8f55a' },
    'replied': { bg: '#a877ff20', color: '#a877ff' },
  };
  const config = statusConfig[status] || statusConfig.sent;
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

const EmpMessage = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [openReplyDialog, setOpenReplyDialog] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('sentDate');
  const [order, setOrder] = useState('desc');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filterStatus, setFilterStatus] = useState('all');

  const employeeId = localStorage.getItem('userId');
  const employeeName = localStorage.getItem('userName');

  useEffect(() => {
    if (!employeeId) {
      return;
    }
    fetchMessages();
  }, [employeeId]);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/auth/messages/employee/${employeeId}`);
      const empMessages = response.data || [];
      setMessages(empMessages);
    } catch (error) {
      console.error('Error fetching messages:', error);
      const mockMessages = [
        { id: 'MSG001', employeeId: employeeId, employeeName: 'Admin', title: 'Welcome Aboard!', subject: 'Welcome to Traployee', content: 'Welcome to the team! We are excited to have you with us.', attachment: '', attachmentType: '', replyByDate: '2024-12-20', sentDate: '2024-12-15', status: 'read', isRead: true },
        { id: 'MSG002', employeeId: employeeId, employeeName: 'HR Department', title: 'Policy Update', subject: 'New Company Policies', content: 'Please review the updated company policies attached.', attachment: 'policies.pdf', attachmentType: 'pdf', replyByDate: '2024-12-18', sentDate: '2024-12-14', status: 'replied', isRead: true },
        { id: 'MSG003', employeeId: employeeId, employeeName: 'IT Support', title: 'System Maintenance', subject: 'Scheduled Downtime', content: 'The system will be down for maintenance on Sunday from 2AM to 4AM.', attachment: '', attachmentType: '', replyByDate: '2024-12-16', sentDate: '2024-12-13', status: 'sent', isRead: false },
      ];
      setMessages(mockMessages);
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

  const handleViewMessage = (message) => {
    setSelectedMessage(message);
    setOpenViewDialog(true);
    if (!message.isRead) {
      markAsRead(message.id);
    }
  };

  const markAsRead = async (messageId) => {
    try {
      await api.put(`/auth/messages/${messageId}/read`);
      setMessages(prev => prev.map(m => 
        m.id === messageId ? { ...m, isRead: true, status: 'read' } : m
      ));
    } catch (error) {
      console.error('Error marking as read:', error);
      setMessages(prev => prev.map(m => 
        m.id === messageId ? { ...m, isRead: true, status: 'read' } : m
      ));
    }
  };

  const handleOpenReplyDialog = (message) => {
    setSelectedMessage(message);
    setReplyText('');
    setOpenReplyDialog(true);
  };

  const handleSendReply = async () => {
    if (!replyText.trim()) {
      showSnackbar('Please enter a reply message', 'error');
      return;
    }

    try {
      await api.post(`/auth/messages/${selectedMessage.id}/reply`, { reply: replyText });
      showSnackbar('Reply sent successfully');
      setOpenReplyDialog(false);
      fetchMessages();
    } catch (error) {
      console.error('Reply error:', error);
      setMessages(prev => prev.map(m => 
        m.id === selectedMessage.id ? { ...m, status: 'replied' } : m
      ));
      showSnackbar('Reply sent (Demo Mode)', 'success');
      setOpenReplyDialog(false);
    }
  };

const handleDownloadAttachment = async (attachmentName) => {
  if (!attachmentName) {
    showSnackbar('No attachment to download', 'error');
    return;
  }

  try {
    const response = await api.get(`/auth/messages/download/${attachmentName}`, {
      responseType: 'blob'
    });
    
    // Check if response is an error blob
    if (response.data.type === 'application/json') {
      const text = await response.data.text();
      const error = JSON.parse(text);
      if (error.message) {
        showSnackbar('File not found on server', 'error');
        return;
      }
    }
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', attachmentName);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    showSnackbar('File downloaded successfully');
  } catch (error) {
    console.error('Download error:', error);
    // Demo mode fallback
    if (error.response?.status === 404) {
      showSnackbar(`File "${attachmentName}" not found on server. This is a demo preview.`, 'info');
    } else {
      showSnackbar('Download failed. Please try again.', 'error');
    }
  }
};

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const getFileIcon = (type) => {
    switch(type) {
      case 'pdf': return <span>📄</span>;
      case 'doc': return <span>📝</span>;
      case 'image': return <span>🖼️</span>;
      default: return <AttachFileIcon sx={{ fontSize: 16 }} />;
    }
  };

  const filteredMessages = messages.filter((msg) => {
    const matchesSearch = 
      msg.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.id?.toLowerCase().includes(searchTerm);
    
    const matchesStatus = filterStatus === 'all' || msg.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const sortedMessages = [...filteredMessages].sort((a, b) => {
    let aVal = a[orderBy];
    let bVal = b[orderBy];
    if (order === 'asc') return aVal > bVal ? 1 : -1;
    return aVal < bVal ? 1 : -1;
  });

  const paginatedMessages = sortedMessages.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const stats = {
    total: messages.length,
    unread: messages.filter(m => !m.isRead).length,
    replied: messages.filter(m => m.status === 'replied').length,
    read: messages.filter(m => m.status === 'read').length,
  };

  const statusOptions = [
    { value: 'all', label: 'All' },
    { value: 'sent', label: 'Sent' },
    { value: 'read', label: 'Read' },
    { value: 'replied', label: 'Replied' },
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
            My Messages
            <Badge badgeContent={stats.unread} sx={{ ml: 2, '& .MuiBadge-badge': { bgcolor: '#ffb340', color: '#111', fontSize: 14 } }} />
          </MainTitle>
          <Subtitle>
            View and reply to your messages • {stats.unread} unread • {stats.replied} replied
          </Subtitle>
        </TitleSection>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchMessages}
          sx={{ borderColor: '#c8f55a', color: '#c8f55a', borderRadius: 2 }}
        >
          Refresh
        </Button>
      </HeaderSection>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 3, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 3, textAlign: 'center' }}>
            <EmailIcon sx={{ fontSize: 32, color: '#c8f55a', mb: 1 }} />
            <Typography variant="h3" fontWeight="bold" color="#f0ede8">{stats.total}</Typography>
            <Typography variant="body2" color="#888882">Total Messages</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 3, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 3, textAlign: 'center' }}>
            <MarkunreadIcon sx={{ fontSize: 32, color: '#ffb340', mb: 1 }} />
            <Typography variant="h3" fontWeight="bold" color="#f0ede8">{stats.unread}</Typography>
            <Typography variant="body2" color="#888882">Unread Messages</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 3, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 3, textAlign: 'center' }}>
            <MarkEmailReadIcon sx={{ fontSize: 32, color: '#5adf8c', mb: 1 }} />
            <Typography variant="h3" fontWeight="bold" color="#f0ede8">{stats.read}</Typography>
            <Typography variant="body2" color="#888882">Read Messages</Typography>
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
                placeholder="Search by title, subject, or ID..."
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
              <Button fullWidth variant="outlined" startIcon={<RefreshIcon />} onClick={fetchMessages} sx={{ borderColor: '#c8f55a', color: '#c8f55a', borderRadius: 2, height: 46 }}>Refresh</Button>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      {/* Messages Table */}
      <GlassTable>
        <Table>
          <TableHead>
            <StyledTableRow sx={{ bgcolor: '#111110' }}>
              <StyledTableCell><TableSortLabel active={orderBy === 'id'} direction={order} onClick={() => handleSort('id')} sx={{ color: '#f0ede8', fontWeight: 600 }}>ID</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'title'} direction={order} onClick={() => handleSort('title')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Title</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'subject'} direction={order} onClick={() => handleSort('subject')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Subject</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'sentDate'} direction={order} onClick={() => handleSort('sentDate')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Sent Date</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'status'} direction={order} onClick={() => handleSort('status')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Status</TableSortLabel></StyledTableCell>
              <StyledTableCell align="center">Actions</StyledTableCell>
            </StyledTableRow>
          </TableHead>
          <TableBody>
            {paginatedMessages.length === 0 ? (
              <StyledTableRow>
                <StyledTableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                    <EmailIcon sx={{ fontSize: 64, color: '#4a4a47' }} />
                    <Typography color="#888882">No messages found</Typography>
                  </Box>
                </StyledTableCell>
              </StyledTableRow>
            ) : (
              paginatedMessages.map((message, index) => (
                <Grow in key={message.id} timeout={300 + index * 50}>
                  <StyledTableRow sx={{ opacity: message.isRead ? 0.7 : 1 }}>
                    <StyledTableCell><Chip label={`#${message.id}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#c8f55a', fontFamily: "'DM Mono', monospace" }} /></StyledTableCell>
                    <StyledTableCell><Typography fontWeight={!message.isRead ? 600 : 400} color="#f0ede8">{message.title}</Typography></StyledTableCell>
                    <StyledTableCell><Typography variant="body2" color="#888882" noWrap sx={{ maxWidth: 200 }}>{message.subject}</Typography></StyledTableCell>
                    <StyledTableCell><Box display="flex" alignItems="center" gap={1}><ScheduleIcon sx={{ fontSize: 14, color: '#4a4a47' }} /><Typography color="#888882">{message.sentDate}</Typography></Box></StyledTableCell>
                    <StyledTableCell>
                      <StatusChip label={message.status?.toUpperCase()} status={message.status} />
                      {!message.isRead && <Chip label="New" size="small" sx={{ ml: 1, bgcolor: '#ffb340', color: '#111', height: 20, fontSize: 9 }} />}
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="View Details">
                          <IconButton size="small" onClick={() => handleViewMessage(message)} sx={{ color: '#5ab4ff' }}>
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Reply">
                          <IconButton size="small" onClick={() => handleOpenReplyDialog(message)} sx={{ color: '#c8f55a' }}>
                            <ReplyIcon fontSize="small" />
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
        <TablePagination rowsPerPageOptions={[5, 10, 25, 50]} component="div" count={filteredMessages.length} rowsPerPage={rowsPerPage} page={page} onPageChange={(e, p) => setPage(p)} onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }} sx={{ color: '#f0ede8', borderTop: '1px solid #2a2a28', '& .MuiTablePagination-selectIcon': { color: '#888882' }, '& .MuiIconButton-root': { color: '#888882' } }} />
      </GlassTable>

      {/* View Message Modal - Exact replica of Messages.jsx */}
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
            {selectedMessage && (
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
                        {formatValue(selectedMessage.title)}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ p: 3 }}>
                  {/* Quick Info Chips */}
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 3 }}>
                    <Chip
                      icon={<BadgeIcon sx={{ fontSize: 16 }} />}
                      label={`ID: ${formatValue(selectedMessage.id)}`}
                      size="small"
                      sx={{ bgcolor: '#2a2a28', color: '#c8f55a', fontFamily: "'DM Mono', monospace" }}
                    />
                    <Chip
                      icon={<PersonIcon sx={{ fontSize: 16 }} />}
                      label={`From: ${formatValue(selectedMessage.employeeName)}`}
                      size="small"
                      sx={{ bgcolor: '#2a2a28', color: '#5ab4ff', fontFamily: "'DM Mono', monospace" }}
                    />
                    <Chip
                      icon={<ScheduleIcon sx={{ fontSize: 16 }} />}
                      label={`Sent: ${formatValue(selectedMessage.sentDate)}`}
                      size="small"
                      sx={{ bgcolor: '#2a2a28', color: '#ffb340', fontFamily: "'DM Mono', monospace" }}
                    />
                    {selectedMessage.replyByDate && (
                      <Chip
                        icon={<ScheduleIcon sx={{ fontSize: 16 }} />}
                        label={`Reply By: ${formatValue(selectedMessage.replyByDate)}`}
                        size="small"
                        sx={{ bgcolor: '#2a2a28', color: '#a877ff', fontFamily: "'DM Mono', monospace" }}
                      />
                    )}
                    <StatusChip label={selectedMessage.status?.toUpperCase()} status={selectedMessage.status} />
                  </Stack>

                  <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />

                  {/* Subject */}
                  <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                    SUBJECT
                  </Typography>
                  <InfoRow>
                    <InfoValue>{formatValue(selectedMessage.subject)}</InfoValue>
                  </InfoRow>

                  <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />

                  {/* Message Content */}
                  <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                    MESSAGE
                  </Typography>
                  <InfoRow>
                    <InfoValue sx={{ whiteSpace: 'pre-wrap' }}>{formatValue(selectedMessage.content)}</InfoValue>
                  </InfoRow>

                  {/* Attachment */}
                  {selectedMessage.attachment && (
                    <>
                      <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
                      <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                        ATTACHMENT
                      </Typography>
                      <InfoRow>
                        <InfoValue>
                          <Box display="flex" alignItems="center" gap={1}>
                            {getFileIcon(selectedMessage.attachmentType)}
                            <Typography variant="body2" color="#888882">{selectedMessage.attachment}</Typography>
                            <Tooltip title="Download">
                              <IconButton 
                                size="small" 
                                onClick={() => handleDownloadAttachment(selectedMessage.attachment)}
                                sx={{ color: '#c8f55a', ml: 1 }}
                              >
                                <DownloadIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </InfoValue>
                      </InfoRow>
                    </>
                  )}

                  {/* Reply Content */}
                  {selectedMessage.replyContent && (
                    <>
                      <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
                      <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                        YOUR REPLY
                      </Typography>
                      <InfoRow>
                        <InfoValue sx={{ whiteSpace: 'pre-wrap' }}>{selectedMessage.replyContent}</InfoValue>
                      </InfoRow>
                    </>
                  )}
                </Box>
              </>
            )}
          </Box>
        </Fade>
      </Modal>

      {/* Reply Dialog - Exact replica of Messages.jsx */}
      <Dialog open={openReplyDialog} onClose={() => setOpenReplyDialog(false)} maxWidth="md" fullWidth PaperProps={{ sx: { bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4 } }}>
        <DialogTitle sx={{ bgcolor: '#111110', borderBottom: '1px solid #2a2a28' }}>
          <Typography variant="h6" fontWeight={700} color="#f0ede8">Reply to Message</Typography>
        </DialogTitle>
        <DialogContent sx={{ bgcolor: '#111110', borderBottom: '1px solid #2a2a28' , p:3}}>
          <Typography variant="body2" color="#888882" sx={{mt: 3, mb : 3 , fontSize: 16}}>
            Replying to: <strong style={{ color: '#c8f55a' }}>{selectedMessage?.title}</strong> from <strong style={{ color: '#5ab4ff' }}>{selectedMessage?.employeeName}</strong>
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
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2 , bgcolor: '#111110', borderBottom: '1px solid #2a2a28'}}>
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

export default EmpMessage;