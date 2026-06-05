import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  IconButton,
  Chip,
  TextField,
  MenuItem,
  Tooltip,
  Snackbar,
  Alert,
  CircularProgress,
  InputAdornment,
  Divider,
  Stack,
  Badge,
  Avatar,
  Switch,
  FormControlLabel,
  FormControl,
  InputLabel,
  Select,
  Slider,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  Settings as SettingsIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  Palette as PaletteIcon,
  Storage as StorageIcon,
  Api as ApiIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Refresh as RefreshIcon,
  Save as SaveIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  AdminPanelSettings as AdminIcon,
  People as PeopleIcon,
  Delete as DeleteIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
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

const SettingsCard = styled(Paper)(({ theme }) => ({
  background: '#1a1a18',
  border: '1px solid #2a2a28',
  borderRadius: 20,
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: '#c8f55a',
    boxShadow: '0 8px 32px rgba(200, 245, 90, 0.1)',
  },
}));

const SettingsHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  background: '#111110',
  borderBottom: '1px solid #2a2a28',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const SaveButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #c8f55a, #a8d540)',
  color: '#111',
  padding: '10px 24px',
  borderRadius: 12,
  fontWeight: 600,
  '&:hover': {
    opacity: 0.88,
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

const Settings = () => {
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  
  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    companyName: 'Traployee',
    companyEmail: 'contact@traployee.com',
    companyPhone: '+1 234 567 8900',
    companyAddress: '123 Business Ave, Tech City, TC 12345',
    timezone: 'America/New_York',
    dateFormat: 'YYYY-MM-DD',
    language: 'en',
  });

  // Admin Profile Settings
  const [adminProfile, setAdminProfile] = useState({
    fullname: localStorage.getItem('adminFullname') || 'Alex Donovan',
    email: localStorage.getItem('adminEmail') || 'admin@traployee.com',
    username: localStorage.getItem('adminUsername') || 'admin',
    role: localStorage.getItem('adminRole') || 'Super Admin',
    phone: '+1 234 567 8900',
    department: 'IT Administration',
    bio: 'System administrator with 10+ years of experience',
    notifications: true,
    twoFactorAuth: false,
  });

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    sessionTimeout: 60,
    maxLoginAttempts: 5,
    passwordExpiryDays: 90,
    requireStrongPassword: true,
    ipWhitelist: ['192.168.1.1', '10.0.0.1'],
    allowedDomains: ['traployee.com', 'company.com'],
  });

  // Employee Management Settings
  const [employeeSettings, setEmployeeSettings] = useState({
    autoGenerateId: true,
    idPrefix: 'EMP',
    defaultDepartment: 'Engineering',
    requireApproval: false,
    onboardingEmail: true,
    welcomeMessage: 'Welcome to Traployee! We are excited to have you on board.',
    maxEmployeesPerDepartment: 100,
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    desktopNotifications: true,
    assignmentAlerts: true,
    sessionReports: true,
    weeklyDigest: true,
    mentionAlerts: true,
    systemUpdates: true,
    securityAlerts: true,
  });

  // Appearance Settings
  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: 'dark',
    primaryColor: '#c8f55a',
    sidebarCollapsed: false,
    animations: true,
    compactView: false,
    fontSize: 'medium',
  });

  // Integration Settings
  const [integrationSettings, setIntegrationSettings] = useState({
    slackWebhook: '',
    teamsWebhook: '',
    discordWebhook: '',
    googleAnalytics: '',
    sentryDsn: '',
    apiKeys: [
      { id: 1, name: 'Production API Key', key: 'trp_live_abc123def456', createdAt: '2024-01-15', lastUsed: '2024-03-10' },
      { id: 2, name: 'Development API Key', key: 'trp_dev_xyz789ghi012', createdAt: '2024-02-01', lastUsed: '2024-03-12' },
    ],
  });

  // Data Management Settings
  const [dataSettings, setDataSettings] = useState({
    autoBackup: true,
    backupFrequency: 'daily',
    backupTime: '02:00',
    retentionDays: 30,
    compressBackups: true,
  });

  // System Settings
  const [systemSettings, setSystemSettings] = useState({
    systemName: 'Traployee EMS',
    version: '2.0.0',
    environment: 'production',
    debugMode: false,
    maintenanceMode: false,
    logLevel: 'info',
    maxUploadSize: 10,
  });

  const [newApiKey, setNewApiKey] = useState({ name: '' });
  const [newIpAddress, setNewIpAddress] = useState('');
  const [newDomain, setNewDomain] = useState('');

  // Load settings from backend on mount
  useEffect(() => {
    loadAllSettings();
  }, []);

  const loadAllSettings = async () => {
    setLoading(true);
    try {
      const sections = ['general', 'adminProfile', 'security', 'employee', 'notifications', 'appearance', 'integrations', 'data', 'system'];
      
      for (const section of sections) {
        const response = await api.get(`/settings/${section}`);
        if (response.data.success && response.data.data) {
          const settings = response.data.data;
          switch(section) {
            case 'general':
              setGeneralSettings(prev => ({ ...prev, ...settings }));
              break;
            case 'adminProfile':
              setAdminProfile(prev => ({ ...prev, ...settings }));
              break;
            case 'security':
              setSecuritySettings(prev => ({ ...prev, ...settings }));
              break;
            case 'employee':
              setEmployeeSettings(prev => ({ ...prev, ...settings }));
              break;
            case 'notifications':
              setNotificationSettings(prev => ({ ...prev, ...settings }));
              break;
            case 'appearance':
              setAppearanceSettings(prev => ({ ...prev, ...settings }));
              applyAppearanceSettings(settings);
              break;
            case 'integrations':
              setIntegrationSettings(prev => ({ ...prev, ...settings }));
              break;
            case 'data':
              setDataSettings(prev => ({ ...prev, ...settings }));
              break;
            case 'system':
              setSystemSettings(prev => ({ ...prev, ...settings }));
              break;
          }
        }
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyAppearanceSettings = (settings) => {
    // Apply primary color
    if (settings.primaryColor) {
      document.documentElement.style.setProperty('--primary-color', settings.primaryColor);
    }
    // Apply font size
    if (settings.fontSize === 'small') {
      document.body.style.fontSize = '12px';
    } else if (settings.fontSize === 'large') {
      document.body.style.fontSize = '16px';
    } else {
      document.body.style.fontSize = '14px';
    }
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleSaveSettings = async (section) => {
    setLoading(true);
    try {
      let settingsData = {};
      
      switch(section) {
        case 'general':
          settingsData = generalSettings;
          break;
        case 'adminProfile':
          settingsData = adminProfile;
          break;
        case 'security':
          settingsData = securitySettings;
          break;
        case 'employee':
          settingsData = employeeSettings;
          break;
        case 'notifications':
          settingsData = notificationSettings;
          break;
        case 'appearance':
          settingsData = appearanceSettings;
          break;
        case 'integrations':
          settingsData = integrationSettings;
          break;
        case 'data':
          settingsData = dataSettings;
          break;
        case 'system':
          settingsData = systemSettings;
          break;
        default:
          return;
      }
      
      const response = await api.post(`/settings/${section}`, settingsData);
      if (response.data.success) {
        showSnackbar(`${section} settings saved successfully`);
        
        if (section === 'appearance') {
          applyAppearanceSettings(settingsData);
        }
      } else {
        showSnackbar(response.data.message || 'Failed to save settings', 'error');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      showSnackbar('Error saving settings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAllSettings = async () => {
    setLoading(true);
    try {
      const sections = ['general', 'adminProfile', 'security', 'employee', 'notifications', 'appearance', 'integrations', 'data', 'system'];
      
      for (const section of sections) {
        let settingsData = {};
        switch(section) {
          case 'general': settingsData = generalSettings; break;
          case 'adminProfile': settingsData = adminProfile; break;
          case 'security': settingsData = securitySettings; break;
          case 'employee': settingsData = employeeSettings; break;
          case 'notifications': settingsData = notificationSettings; break;
          case 'appearance': settingsData = appearanceSettings; break;
          case 'integrations': settingsData = integrationSettings; break;
          case 'data': settingsData = dataSettings; break;
          case 'system': settingsData = systemSettings; break;
        }
        await api.post(`/settings/${section}`, settingsData);
      }
      
      showSnackbar('All settings saved successfully');
      applyAppearanceSettings(appearanceSettings);
    } catch (error) {
      console.error('Error saving settings:', error);
      showSnackbar('Error saving settings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleExportData = async (type) => {
    try {
      const response = await api.get(`/export/${type}`);
      const blob = new Blob([JSON.stringify(response.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${type}_export_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showSnackbar(`${type} data exported successfully`);
    } catch (error) {
      showSnackbar('Export failed', 'error');
    }
  };

  const handleCreateApiKey = () => {
    if (newApiKey.name) {
      const newKey = {
        id: integrationSettings.apiKeys.length + 1,
        name: newApiKey.name,
        key: `trp_${Math.random().toString(36).substr(2, 16)}`,
        createdAt: new Date().toISOString().split('T')[0],
        lastUsed: 'Never',
      };
      setIntegrationSettings({
        ...integrationSettings,
        apiKeys: [...integrationSettings.apiKeys, newKey],
      });
      setNewApiKey({ name: '' });
      showSnackbar('API key created successfully');
    }
  };

  const handleDeleteApiKey = (id) => {
    setIntegrationSettings({
      ...integrationSettings,
      apiKeys: integrationSettings.apiKeys.filter(key => key.id !== id),
    });
    showSnackbar('API key deleted');
  };

  const handleAddIpAddress = () => {
    if (newIpAddress && !securitySettings.ipWhitelist.includes(newIpAddress)) {
      setSecuritySettings({
        ...securitySettings,
        ipWhitelist: [...securitySettings.ipWhitelist, newIpAddress],
      });
      setNewIpAddress('');
      showSnackbar('IP address added to whitelist');
    }
  };

  const handleRemoveIpAddress = (ip) => {
    setSecuritySettings({
      ...securitySettings,
      ipWhitelist: securitySettings.ipWhitelist.filter(i => i !== ip),
    });
  };

  const handleAddDomain = () => {
    if (newDomain && !securitySettings.allowedDomains.includes(newDomain)) {
      setSecuritySettings({
        ...securitySettings,
        allowedDomains: [...securitySettings.allowedDomains, newDomain],
      });
      setNewDomain('');
      showSnackbar('Domain added to allowed list');
    }
  };

  const handleRemoveDomain = (domain) => {
    setSecuritySettings({
      ...securitySettings,
      allowedDomains: securitySettings.allowedDomains.filter(d => d !== domain),
    });
  };

  const tabs = [
    { label: 'General', icon: <SettingsIcon />, value: 0 },
    { label: 'Admin Profile', icon: <AdminIcon />, value: 1 },
    { label: 'Security', icon: <SecurityIcon />, value: 2 },
    { label: 'Employees', icon: <PeopleIcon />, value: 3 },
    { label: 'Notifications', icon: <NotificationsIcon />, value: 4 },
    { label: 'Appearance', icon: <PaletteIcon />, value: 5 },
    { label: 'Integrations', icon: <ApiIcon />, value: 6 },
    { label: 'Data', icon: <StorageIcon />, value: 7 },
    { label: 'System', icon: <SettingsIcon />, value: 8 },
  ];

  const colorOptions = [
    { value: '#c8f55a', label: 'Lime Green' },
    { value: '#5ab4ff', label: 'Blue' },
    { value: '#ffb340', label: 'Orange' },
    { value: '#5adf8c', label: 'Green' },
    { value: '#a877ff', label: 'Purple' },
    { value: '#ff5a5a', label: 'Red' },
  ];

  return (
    <PageContainer initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <HeaderSection>
        <TitleSection>
          <MainTitle>
            Settings
            <Badge badgeContent="Admin" sx={{ ml: 2, '& .MuiBadge-badge': { bgcolor: '#c8f55a', color: '#111', fontSize: 10 } }} />
          </MainTitle>
          <Subtitle>Configure system settings, manage preferences, and control your workspace</Subtitle>
        </TitleSection>
        <SaveButton startIcon={<SaveIcon />} onClick={handleSaveAllSettings} disabled={loading}>
          {loading ? <CircularProgress size={24} sx={{ color: '#111' }} /> : 'Save All Changes'}
        </SaveButton>
      </HeaderSection>

      <Paper sx={{ mb: 4, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 3, overflow: 'hidden' }}>
        <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} variant="scrollable" scrollButtons="auto" sx={{ borderBottom: '1px solid #2a2a28', px: 2 }}>
          {tabs.map((tab) => (
            <Tab key={tab.value} icon={tab.icon} label={tab.label} sx={{ color: '#888882', '&.Mui-selected': { color: '#c8f55a' } }} />
          ))}
        </Tabs>
      </Paper>

      <Grid container spacing={3}>
        {/* General Settings */}
        {tabValue === 0 && (
          <Grid item xs={12}>
            <SettingsCard>
              <SettingsHeader><SettingsIcon sx={{ color: '#c8f55a' }} /><Typography variant="h6" fontWeight="bold" color="#f0ede8">General Settings</Typography></SettingsHeader>
              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="Company Name" value={generalSettings.companyName} onChange={(e) => setGeneralSettings({ ...generalSettings, companyName: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="Company Email" value={generalSettings.companyEmail} onChange={(e) => setGeneralSettings({ ...generalSettings, companyEmail: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="Company Phone" value={generalSettings.companyPhone} onChange={(e) => setGeneralSettings({ ...generalSettings, companyPhone: e.target.value })} /></Grid>
                  <Grid item xs={12}><PremiumTextField fullWidth multiline rows={2} label="Company Address" value={generalSettings.companyAddress} onChange={(e) => setGeneralSettings({ ...generalSettings, companyAddress: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>Timezone</InputLabel>
                      <Select value={generalSettings.timezone} onChange={(e) => setGeneralSettings({ ...generalSettings, timezone: e.target.value })} label="Timezone">
                        <MenuItem value="America/New_York">Eastern Time (ET)</MenuItem>
                        <MenuItem value="America/Chicago">Central Time (CT)</MenuItem>
                        <MenuItem value="America/Denver">Mountain Time (MT)</MenuItem>
                        <MenuItem value="America/Los_Angeles">Pacific Time (PT)</MenuItem>
                        <MenuItem value="Europe/London">GMT (London)</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>Date Format</InputLabel>
                      <Select value={generalSettings.dateFormat} onChange={(e) => setGeneralSettings({ ...generalSettings, dateFormat: e.target.value })} label="Date Format">
                        <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
                        <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
                        <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>Language</InputLabel>
                      <Select value={generalSettings.language} onChange={(e) => setGeneralSettings({ ...generalSettings, language: e.target.value })} label="Language">
                        <MenuItem value="en">English</MenuItem>
                        <MenuItem value="es">Spanish</MenuItem>
                        <MenuItem value="fr">French</MenuItem>
                        <MenuItem value="de">German</MenuItem>
                        <MenuItem value="ja">Japanese</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </Box>
            </SettingsCard>
          </Grid>
        )}

        {/* Admin Profile */}
        {tabValue === 1 && (
          <Grid item xs={12}>
            <SettingsCard>
              <SettingsHeader><AdminIcon sx={{ color: '#c8f55a' }} /><Typography variant="h6" fontWeight="bold" color="#f0ede8">Admin Profile</Typography></SettingsHeader>
              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} display="flex" justifyContent="center">
                    <Avatar sx={{ width: 100, height: 100, bgcolor: '#c8f55a', color: '#111', fontSize: 40 }}>{adminProfile.fullname.charAt(0)}</Avatar>
                  </Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="Full Name" value={adminProfile.fullname} onChange={(e) => setAdminProfile({ ...adminProfile, fullname: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="Email Address" value={adminProfile.email} onChange={(e) => setAdminProfile({ ...adminProfile, email: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="Username" value={adminProfile.username} onChange={(e) => setAdminProfile({ ...adminProfile, username: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="Role" value={adminProfile.role} disabled /></Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="Phone Number" value={adminProfile.phone} onChange={(e) => setAdminProfile({ ...adminProfile, phone: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="Department" value={adminProfile.department} onChange={(e) => setAdminProfile({ ...adminProfile, department: e.target.value })} /></Grid>
                  <Grid item xs={12}><PremiumTextField fullWidth multiline rows={3} label="Bio" value={adminProfile.bio} onChange={(e) => setAdminProfile({ ...adminProfile, bio: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={adminProfile.notifications} onChange={(e) => setAdminProfile({ ...adminProfile, notifications: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Email Notifications" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={adminProfile.twoFactorAuth} onChange={(e) => setAdminProfile({ ...adminProfile, twoFactorAuth: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Two-Factor Authentication" /></Grid>
                </Grid>
              </Box>
            </SettingsCard>
          </Grid>
        )}

        {/* Security Settings */}
        {tabValue === 2 && (
          <Grid item xs={12}>
            <SettingsCard>
              <SettingsHeader><SecurityIcon sx={{ color: '#c8f55a' }} /><Typography variant="h6" fontWeight="bold" color="#f0ede8">Security Settings</Typography></SettingsHeader>
              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}><Typography variant="body2" color="#888882" gutterBottom>Session Timeout (minutes)</Typography>
                    <Slider value={securitySettings.sessionTimeout} onChange={(e, v) => setSecuritySettings({ ...securitySettings, sessionTimeout: v })} min={15} max={120} step={15} valueLabelDisplay="auto" sx={{ color: '#c8f55a' }} />
                  </Grid>
                  <Grid item xs={12} md={6}><Typography variant="body2" color="#888882" gutterBottom>Max Login Attempts</Typography>
                    <Slider value={securitySettings.maxLoginAttempts} onChange={(e, v) => setSecuritySettings({ ...securitySettings, maxLoginAttempts: v })} min={3} max={10} step={1} valueLabelDisplay="auto" sx={{ color: '#c8f55a' }} />
                  </Grid>
                  <Grid item xs={12} md={6}><Typography variant="body2" color="#888882" gutterBottom>Password Expiry (days)</Typography>
                    <Slider value={securitySettings.passwordExpiryDays} onChange={(e, v) => setSecuritySettings({ ...securitySettings, passwordExpiryDays: v })} min={30} max={180} step={30} valueLabelDisplay="auto" sx={{ color: '#c8f55a' }} />
                  </Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={securitySettings.requireStrongPassword} onChange={(e) => setSecuritySettings({ ...securitySettings, requireStrongPassword: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Require Strong Password" /></Grid>
                  <Grid item xs={12}><Divider sx={{ borderColor: '#2a2a28' }} /><Typography variant="subtitle2" color="#c8f55a" sx={{ mt: 2, mb: 1 }}>IP Whitelist</Typography>
                    <Box display="flex" alignItems="center" gap={1}>
                      <TextField size="small" placeholder="Enter IP address" value={newIpAddress} onChange={(e) => setNewIpAddress(e.target.value)} sx={{ '& .MuiOutlinedInput-root': { color: '#f0ede8', '& fieldset': { borderColor: '#2a2a28' } } }} />
                      <Button variant="contained" onClick={handleAddIpAddress} sx={{ bgcolor: '#c8f55a', color: '#111' }}>Add</Button>
                    </Box>
                    <Box mt={1} display="flex" flexWrap="wrap" gap={1}>
                      {securitySettings.ipWhitelist.map((ip) => (<Chip key={ip} label={ip} onDelete={() => handleRemoveIpAddress(ip)} sx={{ bgcolor: '#2a2a28', color: '#c8f55a' }} />))}
                    </Box>
                  </Grid>
                  <Grid item xs={12}><Divider sx={{ borderColor: '#2a2a28' }} /><Typography variant="subtitle2" color="#c8f55a" sx={{ mt: 2, mb: 1 }}>Allowed Domains</Typography>
                    <Box display="flex" alignItems="center" gap={1}>
                      <TextField size="small" placeholder="Enter domain" value={newDomain} onChange={(e) => setNewDomain(e.target.value)} sx={{ '& .MuiOutlinedInput-root': { color: '#f0ede8', '& fieldset': { borderColor: '#2a2a28' } } }} />
                      <Button variant="contained" onClick={handleAddDomain} sx={{ bgcolor: '#c8f55a', color: '#111' }}>Add</Button>
                    </Box>
                    <Box mt={1} display="flex" flexWrap="wrap" gap={1}>
                      {securitySettings.allowedDomains.map((domain) => (<Chip key={domain} label={domain} onDelete={() => handleRemoveDomain(domain)} sx={{ bgcolor: '#2a2a28', color: '#c8f55a' }} />))}
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </SettingsCard>
          </Grid>
        )}

        {/* Employee Management Settings */}
        {tabValue === 3 && (
          <Grid item xs={12}>
            <SettingsCard>
              <SettingsHeader><PeopleIcon sx={{ color: '#c8f55a' }} /><Typography variant="h6" fontWeight="bold" color="#f0ede8">Employee Management</Typography></SettingsHeader>
              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={employeeSettings.autoGenerateId} onChange={(e) => setEmployeeSettings({ ...employeeSettings, autoGenerateId: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Auto-generate Employee ID" /></Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="ID Prefix" value={employeeSettings.idPrefix} onChange={(e) => setEmployeeSettings({ ...employeeSettings, idPrefix: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>Default Department</InputLabel>
                      <Select value={employeeSettings.defaultDepartment} onChange={(e) => setEmployeeSettings({ ...employeeSettings, defaultDepartment: e.target.value })} label="Default Department">
                        <MenuItem value="Engineering">Engineering</MenuItem>
                        <MenuItem value="Sales">Sales</MenuItem>
                        <MenuItem value="Marketing">Marketing</MenuItem>
                        <MenuItem value="HR">Human Resources</MenuItem>
                        <MenuItem value="Finance">Finance</MenuItem>
                        <MenuItem value="Operations">Operations</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={employeeSettings.requireApproval} onChange={(e) => setEmployeeSettings({ ...employeeSettings, requireApproval: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Require Manager Approval" /></Grid>
                  <Grid item xs={12}><FormControlLabel control={<Switch checked={employeeSettings.onboardingEmail} onChange={(e) => setEmployeeSettings({ ...employeeSettings, onboardingEmail: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Send Welcome Email on Registration" /></Grid>
                  <Grid item xs={12}><PremiumTextField fullWidth multiline rows={3} label="Welcome Message" value={employeeSettings.welcomeMessage} onChange={(e) => setEmployeeSettings({ ...employeeSettings, welcomeMessage: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}><Typography variant="body2" color="#888882" gutterBottom>Max Employees per Department</Typography>
                    <Slider value={employeeSettings.maxEmployeesPerDepartment} onChange={(e, v) => setEmployeeSettings({ ...employeeSettings, maxEmployeesPerDepartment: v })} min={10} max={500} step={10} valueLabelDisplay="auto" sx={{ color: '#c8f55a' }} />
                  </Grid>
                </Grid>
              </Box>
            </SettingsCard>
          </Grid>
        )}

        {/* Notification Settings */}
        {tabValue === 4 && (
          <Grid item xs={12}>
            <SettingsCard>
              <SettingsHeader><NotificationsIcon sx={{ color: '#c8f55a' }} /><Typography variant="h6" fontWeight="bold" color="#f0ede8">Notification Preferences</Typography></SettingsHeader>
              <Box sx={{ p: 3 }}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={notificationSettings.emailNotifications} onChange={(e) => setNotificationSettings({ ...notificationSettings, emailNotifications: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Email Notifications" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={notificationSettings.desktopNotifications} onChange={(e) => setNotificationSettings({ ...notificationSettings, desktopNotifications: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Desktop Notifications" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={notificationSettings.assignmentAlerts} onChange={(e) => setNotificationSettings({ ...notificationSettings, assignmentAlerts: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Assignment Alerts" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={notificationSettings.sessionReports} onChange={(e) => setNotificationSettings({ ...notificationSettings, sessionReports: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Session Reports" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={notificationSettings.weeklyDigest} onChange={(e) => setNotificationSettings({ ...notificationSettings, weeklyDigest: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Weekly Digest" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={notificationSettings.mentionAlerts} onChange={(e) => setNotificationSettings({ ...notificationSettings, mentionAlerts: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Mention Alerts" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={notificationSettings.systemUpdates} onChange={(e) => setNotificationSettings({ ...notificationSettings, systemUpdates: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="System Updates" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={notificationSettings.securityAlerts} onChange={(e) => setNotificationSettings({ ...notificationSettings, securityAlerts: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Security Alerts" /></Grid>
                </Grid>
              </Box>
            </SettingsCard>
          </Grid>
        )}

        {/* Appearance Settings */}
        {tabValue === 5 && (
          <Grid item xs={12}>
            <SettingsCard>
              <SettingsHeader><PaletteIcon sx={{ color: '#c8f55a' }} /><Typography variant="h6" fontWeight="bold" color="#f0ede8">Appearance</Typography></SettingsHeader>
              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>Theme</InputLabel>
                      <Select value={appearanceSettings.theme} onChange={(e) => setAppearanceSettings({ ...appearanceSettings, theme: e.target.value })} label="Theme">
                        <MenuItem value="dark"><DarkModeIcon sx={{ mr: 1 }} /> Dark</MenuItem>
                        <MenuItem value="light"><LightModeIcon sx={{ mr: 1 }} /> Light</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>Primary Color</InputLabel>
                      <Select value={appearanceSettings.primaryColor} onChange={(e) => setAppearanceSettings({ ...appearanceSettings, primaryColor: e.target.value })} label="Primary Color">
                        {colorOptions.map(color => (<MenuItem key={color.value} value={color.value}><Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Box sx={{ width: 20, height: 20, borderRadius: '50%', bgcolor: color.value }} />{color.label}</Box></MenuItem>))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={appearanceSettings.sidebarCollapsed} onChange={(e) => setAppearanceSettings({ ...appearanceSettings, sidebarCollapsed: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Collapsed Sidebar by Default" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={appearanceSettings.animations} onChange={(e) => setAppearanceSettings({ ...appearanceSettings, animations: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Enable Animations" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={appearanceSettings.compactView} onChange={(e) => setAppearanceSettings({ ...appearanceSettings, compactView: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Compact View Mode" /></Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>Font Size</InputLabel>
                      <Select value={appearanceSettings.fontSize} onChange={(e) => setAppearanceSettings({ ...appearanceSettings, fontSize: e.target.value })} label="Font Size">
                        <MenuItem value="small">Small</MenuItem>
                        <MenuItem value="medium">Medium</MenuItem>
                        <MenuItem value="large">Large</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </Box>
            </SettingsCard>
          </Grid>
        )}

        {/* Integration Settings */}
        {tabValue === 6 && (
          <Grid item xs={12}>
            <SettingsCard>
              <SettingsHeader><ApiIcon sx={{ color: '#c8f55a' }} /><Typography variant="h6" fontWeight="bold" color="#f0ede8">API & Integrations</Typography></SettingsHeader>
              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12}><PremiumTextField fullWidth label="Slack Webhook URL" value={integrationSettings.slackWebhook} onChange={(e) => setIntegrationSettings({ ...integrationSettings, slackWebhook: e.target.value })} placeholder="https://hooks.slack.com/services/..." /></Grid>
                  <Grid item xs={12}><PremiumTextField fullWidth label="Microsoft Teams Webhook" value={integrationSettings.teamsWebhook} onChange={(e) => setIntegrationSettings({ ...integrationSettings, teamsWebhook: e.target.value })} /></Grid>
                  <Grid item xs={12}><PremiumTextField fullWidth label="Discord Webhook" value={integrationSettings.discordWebhook} onChange={(e) => setIntegrationSettings({ ...integrationSettings, discordWebhook: e.target.value })} /></Grid>
                  <Grid item xs={12}><PremiumTextField fullWidth label="Google Analytics ID" value={integrationSettings.googleAnalytics} onChange={(e) => setIntegrationSettings({ ...integrationSettings, googleAnalytics: e.target.value })} placeholder="UA-XXXXXXXXX-X" /></Grid>
                  <Grid item xs={12}><PremiumTextField fullWidth label="Sentry DSN" value={integrationSettings.sentryDsn} onChange={(e) => setIntegrationSettings({ ...integrationSettings, sentryDsn: e.target.value })} /></Grid>
                </Grid>
                <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
                <Typography variant="subtitle2" color="#c8f55a" mb={2}>API Keys</Typography>
                <Box display="flex" alignItems="center" gap={2} mb={2}>
                  <TextField label="Key Name" value={newApiKey.name} onChange={(e) => setNewApiKey({ ...newApiKey, name: e.target.value })} sx={{ flex: 1, '& .MuiOutlinedInput-root': { color: '#f0ede8', '& fieldset': { borderColor: '#2a2a28' } } }} />
                  <Button variant="contained" onClick={handleCreateApiKey} sx={{ bgcolor: '#c8f55a', color: '#111' }}>Generate Key</Button>
                </Box>
                <TableContainer component={Paper} sx={{ bgcolor: '#111110' }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ color: '#c8f55a' }}>Name</TableCell>
                        <TableCell sx={{ color: '#c8f55a' }}>API Key</TableCell>
                        <TableCell sx={{ color: '#c8f55a' }}>Created</TableCell>
                        <TableCell sx={{ color: '#c8f55a' }}>Last Used</TableCell>
                        <TableCell sx={{ color: '#c8f55a' }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {integrationSettings.apiKeys.map((key) => (
                        <TableRow key={key.id}>
                          <TableCell sx={{ color: '#f0ede8' }}>{key.name}</TableCell>
                          <TableCell><code style={{ background: '#2a2a28', padding: '2px 6px', borderRadius: 4, fontSize: 11 }}>{key.key}</code></TableCell>
                          <TableCell sx={{ color: '#888882' }}>{key.createdAt}</TableCell>
                          <TableCell sx={{ color: '#888882' }}>{key.lastUsed}</TableCell>
                          <TableCell><IconButton size="small" onClick={() => handleDeleteApiKey(key.id)} sx={{ color: '#ff5a5a' }}><DeleteIcon /></IconButton></TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            </SettingsCard>
          </Grid>
        )}

        {/* Data Management */}
        {tabValue === 7 && (
          <Grid item xs={12}>
            <SettingsCard>
              <SettingsHeader><StorageIcon sx={{ color: '#c8f55a' }} /><Typography variant="h6" fontWeight="bold" color="#f0ede8">Data Management</Typography></SettingsHeader>
              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={dataSettings.autoBackup} onChange={(e) => setDataSettings({ ...dataSettings, autoBackup: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Automatic Backups" /></Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>Backup Frequency</InputLabel>
                      <Select value={dataSettings.backupFrequency} onChange={(e) => setDataSettings({ ...dataSettings, backupFrequency: e.target.value })} label="Backup Frequency">
                        <MenuItem value="hourly">Hourly</MenuItem>
                        <MenuItem value="daily">Daily</MenuItem>
                        <MenuItem value="weekly">Weekly</MenuItem>
                        <MenuItem value="monthly">Monthly</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth type="time" label="Backup Time" value={dataSettings.backupTime} onChange={(e) => setDataSettings({ ...dataSettings, backupTime: e.target.value })} InputLabelProps={{ shrink: true }} /></Grid>
                  <Grid item xs={12} md={6}><Typography variant="body2" color="#888882" gutterBottom>Retention Days</Typography>
                    <Slider value={dataSettings.retentionDays} onChange={(e, v) => setDataSettings({ ...dataSettings, retentionDays: v })} min={7} max={365} step={7} valueLabelDisplay="auto" sx={{ color: '#c8f55a' }} />
                  </Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={dataSettings.compressBackups} onChange={(e) => setDataSettings({ ...dataSettings, compressBackups: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Compress Backups" /></Grid>
                  <Grid item xs={12}><Divider sx={{ my: 2, borderColor: '#2a2a28' }} /><Typography variant="subtitle2" color="#c8f55a" mb={2}>Export / Import Data</Typography>
                    <Stack direction="row" spacing={2}>
                      <Button variant="outlined" startIcon={<DownloadIcon />} onClick={() => handleExportData('employees')} sx={{ borderColor: '#2a2a28', color: '#f0ede8' }}>Export Employees</Button>
                      <Button variant="outlined" startIcon={<DownloadIcon />} onClick={() => handleExportData('assignments')} sx={{ borderColor: '#2a2a28', color: '#f0ede8' }}>Export Assignments</Button>
                      <Button variant="outlined" startIcon={<DownloadIcon />} onClick={() => handleExportData('messages')} sx={{ borderColor: '#2a2a28', color: '#f0ede8' }}>Export Messages</Button>
                      <Button variant="outlined" startIcon={<DownloadIcon />} onClick={() => handleExportData('all')} sx={{ borderColor: '#2a2a28', color: '#f0ede8' }}>Export All Data</Button>
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            </SettingsCard>
          </Grid>
        )}

        {/* System Settings */}
        {tabValue === 8 && (
          <Grid item xs={12}>
            <SettingsCard>
              <SettingsHeader><SettingsIcon sx={{ color: '#c8f55a' }} /><Typography variant="h6" fontWeight="bold" color="#f0ede8">System Configuration</Typography></SettingsHeader>
              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="System Name" value={systemSettings.systemName} onChange={(e) => setSystemSettings({ ...systemSettings, systemName: e.target.value })} /></Grid>
                  <Grid item xs={12} md={6}><PremiumTextField fullWidth label="Version" value={systemSettings.version} disabled /></Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>Environment</InputLabel>
                      <Select value={systemSettings.environment} onChange={(e) => setSystemSettings({ ...systemSettings, environment: e.target.value })} label="Environment">
                        <MenuItem value="development">Development</MenuItem>
                        <MenuItem value="staging">Staging</MenuItem>
                        <MenuItem value="production">Production</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={systemSettings.debugMode} onChange={(e) => setSystemSettings({ ...systemSettings, debugMode: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Debug Mode" /></Grid>
                  <Grid item xs={12} md={6}><FormControlLabel control={<Switch checked={systemSettings.maintenanceMode} onChange={(e) => setSystemSettings({ ...systemSettings, maintenanceMode: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Maintenance Mode" /></Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>Log Level</InputLabel>
                      <Select value={systemSettings.logLevel} onChange={(e) => setSystemSettings({ ...systemSettings, logLevel: e.target.value })} label="Log Level">
                        <MenuItem value="error">Error</MenuItem>
                        <MenuItem value="warn">Warning</MenuItem>
                        <MenuItem value="info">Info</MenuItem>
                        <MenuItem value="debug">Debug</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}><Typography variant="body2" color="#888882" gutterBottom>Max Upload Size (MB)</Typography>
                    <Slider value={systemSettings.maxUploadSize} onChange={(e, v) => setSystemSettings({ ...systemSettings, maxUploadSize: v })} min={1} max={100} step={1} valueLabelDisplay="auto" sx={{ color: '#c8f55a' }} />
                  </Grid>
                </Grid>
              </Box>
            </SettingsCard>
          </Grid>
        )}
      </Grid>

      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ bgcolor: '#1a1a18', color: '#f0ede8', border: `1px solid ${snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a'}`, '& .MuiAlert-icon': { color: snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a' } }}>{snackbar.message}</Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default Settings;