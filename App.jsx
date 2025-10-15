import { useState } from 'react'
import './App.css'
import IndiaMap from './IndiaMap'

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [emergencyForm, setEmergencyForm] = useState({
    name: '',
    location: '',
    emergencyType: '',
    description: '',
    contact: ''
  })
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  })
  const [volunteerForm, setVolunteerForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    skills: '',
    availability: '',
    experience: ''
  })
  const [disasterLocations, setDisasterLocations] = useState([
    { id: 1, type: 'flood', location: 'Mumbai, Maharashtra', lat: 19.0760, lng: 72.8777, severity: 'high', date: '2024-01-15' },
    { id: 2, type: 'earthquake', location: 'Delhi, Delhi', lat: 28.7041, lng: 77.1025, severity: 'medium', date: '2024-01-10' },
    { id: 3, type: 'cyclone', location: 'Kolkata, West Bengal', lat: 22.5726, lng: 88.3639, severity: 'high', date: '2024-01-12' },
    { id: 4, type: 'drought', location: 'Rajasthan', lat: 26.2389, lng: 73.0243, severity: 'medium', date: '2024-01-08' },
    { id: 5, type: 'fire', location: 'Bangalore, Karnataka', lat: 12.9716, lng: 77.5946, severity: 'low', date: '2024-01-14' },
    { id: 6, type: 'flood', location: 'Chennai, Tamil Nadu', lat: 13.0827, lng: 80.2707, severity: 'high', date: '2024-01-13' }
  ])
  const [mapFilter, setMapFilter] = useState('all')
  const [officerAssignments, setOfficerAssignments] = useState([]);
  // Store all registered volunteers
  const [volunteers, setVolunteers] = useState([]);

  const handleInputChange = (e) => {
    setEmergencyForm({
      ...emergencyForm,
      [e.target.name]: e.target.value
    })
  }

  const handleLoginChange = (e) => {
    setLoginForm({
      ...loginForm,
      [e.target.name]: e.target.value
    })
  }

  const handleVolunteerChange = (e) => {
    setVolunteerForm({
      ...volunteerForm,
      [e.target.name]: e.target.value
    })
  }

  const handleLogin = (e) => {
    e.preventDefault()
    // Simple authentication simulation
    if (loginForm.email && loginForm.password) {
      setIsLoggedIn(true)
      setCurrentUser({ email: loginForm.email, name: loginForm.email.split('@')[0] })
      setLoginForm({ email: '', password: '' })
      setActiveTab('home')
      alert('Login successful!')
    } else {
      alert('Please fill in all fields')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentUser(null)
    setActiveTab('home')
  }

  const handleVolunteerSubmit = (e) => {
    e.preventDefault();
    setVolunteers([
      ...volunteers,
      { ...volunteerForm }
    ]);
    alert('Thank you for volunteering! We will contact you soon.');
    setVolunteerForm({
      name: '',
      email: '',
      phone: '',
      location: '',
      skills: '',
      availability: '',
      experience: ''
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Geocode the location using OpenStreetMap Nominatim
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(emergencyForm.location + ', India')}`);
    const data = await response.json();
    if (data && data.length > 0) {
      const { lat, lon } = data[0];
      setDisasterLocations([
        ...disasterLocations,
        {
          id: disasterLocations.length + 1,
          type: emergencyForm.emergencyType || 'other',
          location: emergencyForm.location,
          lat: parseFloat(lat),
          lng: parseFloat(lon),
          severity: 'reported',
          date: new Date().toISOString().slice(0, 10)
        }
      ]);
      alert('Emergency report submitted! Help is on the way.');
    } else {
      alert('Could not find the location on the map. Please check your input.');
    }
    setEmergencyForm({
      name: '',
      location: '',
      emergencyType: '',
      description: '',
      contact: ''
    });
  }

  const emergencyTypes = [
    'Natural Disaster',
    'Fire Emergency',
    'Medical Emergency',
    'Security Threat',
    'Infrastructure Failure',
    'Other'
  ]

  const safetyTips = [
    {
      title: 'Earthquake Safety',
      tips: ['Drop, Cover, and Hold On', 'Stay indoors until shaking stops', 'Stay away from windows and heavy objects']
    },
    {
      title: 'Fire Safety',
      tips: ['Stop, Drop, and Roll', 'Crawl low under smoke', 'Feel doors before opening']
    },
    {
      title: 'Flood Safety',
      tips: ['Move to higher ground', 'Avoid walking through floodwater', 'Turn off electricity if safe']
    },
    {
      title: 'Medical Emergency',
      tips: ['Call emergency services immediately', 'Stay with the person', 'Follow first aid procedures']
    }
  ]

  const renderHome = () => (
    <div className="home-section">
      <div className="hero">
        <h1>Disaster Management System</h1>
        <p>Stay Safe, Stay Prepared, Stay Connected</p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => setActiveTab('emergency')}>
            Report Emergency
          </button>
          <button className="btn-secondary" onClick={() => setActiveTab('preparedness')}>
            Safety Tips
          </button>
        </div>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">🚨</div>
          <h3>Emergency Response</h3>
          <p>Quick and efficient emergency reporting system</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📱</div>
          <h3>Real-time Updates</h3>
          <p>Get instant notifications about local emergencies</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🛡️</div>
          <h3>Safety Resources</h3>
          <p>Access comprehensive safety guides and tips</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📍</div>
          <h3>Location Services</h3>
          <p>Find nearby emergency services and shelters</p>
        </div>
      </div>
    </div>
  )

  const renderEmergency = () => (
    <div className="emergency-section">
      <h2>Report Emergency</h2>
      <form onSubmit={handleSubmit} className="emergency-form">
        <div className="form-group">
          <label htmlFor="name">Your Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={emergencyForm.name}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location *</label>
          <input
            type="text"
            id="location"
            name="location"
            value={emergencyForm.location}
            onChange={handleInputChange}
            placeholder="Enter your current location"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="emergencyType">Emergency Type *</label>
          <select
            id="emergencyType"
            name="emergencyType"
            value={emergencyForm.emergencyType}
            onChange={handleInputChange}
            required
          >
            <option value="">Select emergency type</option>
            {emergencyTypes.map((type, index) => (
              <option key={index} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={emergencyForm.description}
            onChange={handleInputChange}
            placeholder="Describe the emergency situation"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact">Contact Number *</label>
          <input
            type="tel"
            id="contact"
            name="contact"
            value={emergencyForm.contact}
            onChange={handleInputChange}
            placeholder="Your contact number"
            required
          />
        </div>

        <button type="submit" className="btn-emergency">
          🚨 Submit Emergency Report
        </button>
      </form>

      <div className="emergency-contacts">
        <h3>Emergency Contacts</h3>
        <div className="contact-grid">
          <div className="contact-card">
            <h4>Police</h4>
            <p>100</p>
          </div>
          <div className="contact-card">
            <h4>Fire Department</h4>
            <p>101</p>
          </div>
          <div className="contact-card">
            <h4>Medical Emergency</h4>
            <p>108</p>
          </div>
          <div className="contact-card">
            <h4>Disaster Management</h4>
            <p>1077</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderLogin = () => (
    <div className="login-section">
      <div className="login-container">
        <h2>User Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={loginForm.email}
              onChange={handleLoginChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password *</label>
            <input
              type="password"
              id="password"
              name="password"
              value={loginForm.password}
              onChange={handleLoginChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn-login">
            🔐 Login
          </button>
        </form>

        <div className="login-info">
          <p>Don't have an account? <a href="#" onClick={() => setActiveTab('volunteer')}>Register as Volunteer</a></p>
          <p><a href="#">Forgot Password?</a></p>
        </div>
      </div>
    </div>
  )

  const renderVolunteer = () => (
    <div className="volunteer-section">
      <h2>Volunteer Registration</h2>
      <div className="volunteer-info">
        <p>Join our disaster response team and help make a difference in your community!</p>
      </div>
      
      <form onSubmit={handleVolunteerSubmit} className="volunteer-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="volunteerName">Full Name *</label>
            <input
              type="text"
              id="volunteerName"
              name="name"
              value={volunteerForm.name}
              onChange={handleVolunteerChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="volunteerEmail">Email Address *</label>
            <input
              type="email"
              id="volunteerEmail"
              name="email"
              value={volunteerForm.email}
              onChange={handleVolunteerChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="volunteerPhone">Phone Number *</label>
            <input
              type="tel"
              id="volunteerPhone"
              name="phone"
              value={volunteerForm.phone}
              onChange={handleVolunteerChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="volunteerLocation">Location *</label>
            <input
              type="text"
              id="volunteerLocation"
              name="location"
              value={volunteerForm.location}
              onChange={handleVolunteerChange}
              placeholder="City, State"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="skills">Skills & Expertise *</label>
          <select
            id="skills"
            name="skills"
            value={volunteerForm.skills}
            onChange={handleVolunteerChange}
            required
          >
            <option value="">Select your skills</option>
            <option value="medical">Medical/First Aid</option>
            <option value="rescue">Search & Rescue</option>
            <option value="communication">Communication</option>
            <option value="logistics">Logistics & Supply</option>
            <option value="technical">Technical Support</option>
            <option value="counseling">Counseling & Support</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="availability">Availability *</label>
          <select
            id="availability"
            name="availability"
            value={volunteerForm.availability}
            onChange={handleVolunteerChange}
            required
          >
            <option value="">Select availability</option>
            <option value="immediate">Immediate (24/7)</option>
            <option value="weekdays">Weekdays only</option>
            <option value="weekends">Weekends only</option>
            <option value="flexible">Flexible schedule</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="experience">Previous Experience</label>
          <textarea
            id="experience"
            name="experience"
            value={volunteerForm.experience}
            onChange={handleVolunteerChange}
            placeholder="Describe any previous disaster response or volunteer experience"
            rows="3"
          />
        </div>

        <button type="submit" className="btn-volunteer">
          🤝 Register as Volunteer
        </button>
      </form>

      <div className="volunteer-benefits">
        <h3>Volunteer Benefits</h3>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">🏆</div>
            <h4>Make a Difference</h4>
            <p>Help save lives and support communities in need</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">📚</div>
            <h4>Training & Development</h4>
            <p>Receive professional disaster response training</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🤝</div>
            <h4>Community Network</h4>
            <p>Connect with like-minded volunteers and professionals</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">📜</div>
            <h4>Certification</h4>
            <p>Earn certificates for completed training programs</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderMap = () => (
    <div className="map-section">
      <h2>Disaster Map - India</h2>
      <IndiaMap disasterLocations={disasterLocations.filter(d => mapFilter === 'all' || d.type === mapFilter)} />
    </div>
  )

  const renderPreparedness = () => (
    <div className="preparedness-section">
      <h2>Safety Tips & Preparedness</h2>
      <div className="tips-grid">
        {safetyTips.map((category, index) => (
          <div key={index} className="tip-card">
            <h3>{category.title}</h3>
            <ul>
              {category.tips.map((tip, tipIndex) => (
                <li key={tipIndex}>{tip}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="preparedness-checklist">
        <h3>Emergency Preparedness Checklist</h3>
        <div className="checklist-grid">
          <div className="checklist-item">
            <input type="checkbox" id="water" />
            <label htmlFor="water">3-day water supply (1 gallon per person per day)</label>
          </div>
          <div className="checklist-item">
            <input type="checkbox" id="food" />
            <label htmlFor="food">3-day supply of non-perishable food</label>
          </div>
          <div className="checklist-item">
            <input type="checkbox" id="firstaid" />
            <label htmlFor="firstaid">First aid kit and medications</label>
          </div>
          <div className="checklist-item">
            <input type="checkbox" id="flashlight" />
            <label htmlFor="flashlight">Flashlight and extra batteries</label>
          </div>
          <div className="checklist-item">
            <input type="checkbox" id="radio" />
            <label htmlFor="radio">Battery-powered or hand-crank radio</label>
          </div>
          <div className="checklist-item">
            <input type="checkbox" id="documents" />
            <label htmlFor="documents">Important documents in waterproof container</label>
          </div>
        </div>
      </div>
    </div>
  )

  const renderOfficer = () => {
    const unassignedDisasters = disasterLocations.filter(
      d => !officerAssignments.some(a => a.disasterId === d.id)
    );

    const handleAssign = (disasterId, volunteerEmail) => {
      setOfficerAssignments([
        ...officerAssignments,
        { disasterId, volunteerEmail }
      ]);
    };

    return (
      <div className="officer-section">
        <div className="officer-hero">
          <h1>Officer Dashboard</h1>
          <p>Assign volunteers to reported disasters and manage response efforts efficiently.</p>
        </div>
        <div className="officer-content-grid">
          <div className="officer-card">
            <h2>Unassigned Disasters</h2>
            {unassignedDisasters.length === 0 ? (
              <p className="success-msg">All disasters have been assigned.</p>
            ) : (
              <table className="officer-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Assign Volunteer</th>
                  </tr>
                </thead>
                <tbody>
                  {unassignedDisasters.map(disaster => (
                    <tr key={disaster.id}>
                      <td>{disaster.type}</td>
                      <td>{disaster.location}</td>
                      <td>{disaster.date}</td>
                      <td>
                        <select onChange={e => handleAssign(disaster.id, e.target.value)} defaultValue="">
                          <option value="" disabled>Select Volunteer</option>
                          {volunteers.map(v => (
                            <option key={v.email} value={v.email}>{v.name} ({v.email})</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <div className="officer-card">
            <h2>Assignments</h2>
            {officerAssignments.length === 0 ? (
              <p>No assignments yet.</p>
            ) : (
              <ul className="assignment-list">
                {officerAssignments.map(a => {
                  const disaster = disasterLocations.find(d => d.id === a.disasterId);
                  const volunteer = volunteers.find(v => v.email === a.volunteerEmail);
                  return (
                    <li key={a.disasterId + a.volunteerEmail}>
                      <span className="assignment-disaster">{disaster?.type} at {disaster?.location}</span>
                      <span className="assignment-arrow">→</span>
                      <span className="assignment-volunteer">{volunteer?.name} ({volunteer?.email})</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">
          <h2>🚨 Disaster Management</h2>
        </div>
        <div className="nav-links">
          <button 
            className={activeTab === 'home' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActiveTab('home')}
          >
            Home
          </button>
          <button 
            className={activeTab === 'emergency' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActiveTab('emergency')}
          >
            Emergency
          </button>
          <button 
            className={activeTab === 'map' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActiveTab('map')}
          >
            Map
          </button>
          <button 
            className={activeTab === 'volunteer' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActiveTab('volunteer')}
          >
            Volunteer
          </button>
          <button 
            className={activeTab === 'preparedness' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActiveTab('preparedness')}
          >
            Preparedness
          </button>
          <button 
            className={activeTab === 'officer' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActiveTab('officer')}
          >
            Officer
          </button>
          {!isLoggedIn ? (
            <button 
              className={activeTab === 'login' ? 'nav-link active' : 'nav-link'}
              onClick={() => setActiveTab('login')}
            >
              Login
            </button>
          ) : (
            <div className="user-menu">
              <span className="user-name">Welcome, {currentUser?.name}</span>
              <button className="nav-link logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      <main className="main-content">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'emergency' && renderEmergency()}
        {activeTab === 'map' && renderMap()}
        {activeTab === 'volunteer' && renderVolunteer()}
        {activeTab === 'login' && renderLogin()}
        {activeTab === 'preparedness' && renderPreparedness()}
        {activeTab === 'officer' && renderOfficer()}
      </main>

      <footer className="footer">
        <p>&copy; 2024 Disaster Management System. Stay Safe, Stay Prepared.</p>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#privacy">Privacy Policy</a>
        </div>
      </footer>
    </div>
  )
}

export default App
