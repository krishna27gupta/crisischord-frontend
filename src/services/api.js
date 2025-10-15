const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

// Helper function to make API requests
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }
    
    return data;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
};

// Emergency API
export const emergencyAPI = {
  // Get all emergency reports
  getAll: () => apiRequest('/emergency'),
  
  // Get emergency report by ID
  getById: (id) => apiRequest(`/emergency/${id}`),
  
  // Create new emergency report
  create: (reportData) => apiRequest('/emergency', {
    method: 'POST',
    body: JSON.stringify(reportData),
  }),
  
  // Update emergency report status
  updateStatus: (id, status) => apiRequest(`/emergency/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }),
  
  // Get emergency statistics
  getStats: () => apiRequest('/emergency/stats/summary'),
};

// Volunteer API
export const volunteerAPI = {
  // Get all volunteers
  getAll: () => apiRequest('/volunteer'),
  
  // Get volunteer by ID
  getById: (id) => apiRequest(`/volunteer/${id}`),
  
  // Register new volunteer
  register: (volunteerData) => apiRequest('/volunteer', {
    method: 'POST',
    body: JSON.stringify(volunteerData),
  }),
  
  // Update volunteer status
  updateStatus: (id, status) => apiRequest(`/volunteer/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }),
  
  // Get volunteers by location
  getByLocation: (location) => apiRequest(`/volunteer/location/${location}`),
  
  // Get volunteers by skills
  getBySkills: (skill) => apiRequest(`/volunteer/skills/${skill}`),
  
  // Get volunteer statistics
  getStats: () => apiRequest('/volunteer/stats/summary'),
};

// Disaster API
export const disasterAPI = {
  // Get all disasters
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.type) params.append('type', filters.type);
    if (filters.status) params.append('status', filters.status);
    
    const queryString = params.toString();
    return apiRequest(`/disaster${queryString ? `?${queryString}` : ''}`);
  },
  
  // Get disaster by ID
  getById: (id) => apiRequest(`/disaster/${id}`),
  
  // Create new disaster report
  create: (disasterData) => apiRequest('/disaster', {
    method: 'POST',
    body: JSON.stringify(disasterData),
  }),
  
  // Update disaster status
  updateStatus: (id, status) => apiRequest(`/disaster/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }),
  
  // Get disasters by type
  getByType: (type) => apiRequest(`/disaster/type/${type}`),
  
  // Get disasters by location
  getByLocation: (location) => apiRequest(`/disaster/location/${location}`),
  
  // Get disaster statistics
  getStats: () => apiRequest('/disaster/stats/summary'),
};

// Auth API
export const authAPI = {
  // Register new user
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  
  // Login user
  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  
  // Get current user profile
  getProfile: () => apiRequest('/auth/profile'),
  
  // Update user profile
  updateProfile: (profileData) => apiRequest('/auth/profile', {
    method: 'PATCH',
    body: JSON.stringify(profileData),
  }),
  
  // Change password
  changePassword: (passwordData) => apiRequest('/auth/change-password', {
    method: 'PATCH',
    body: JSON.stringify(passwordData),
  }),
};

// Health check
export const healthAPI = {
  check: () => apiRequest('/health'),
};

export default {
  emergency: emergencyAPI,
  volunteer: volunteerAPI,
  disaster: disasterAPI,
  auth: authAPI,
  health: healthAPI,
};
