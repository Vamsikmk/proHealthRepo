// src/App.js
import React, { useState } from 'react';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  
  // Initial form state
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    symptoms: '',
    medical_conditions: '',
    medications: '',
    allergies: '',
    dietary_restrictions: '',
    stress_level: '',
    digestive_symptoms: ''
  });

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Convert comma-separated strings to arrays
      const patientData = {
        ...formData,
        age: parseInt(formData.age, 10),
        stress_level: formData.stress_level ? parseInt(formData.stress_level, 10) : null,
        medical_conditions: formData.medical_conditions ? formData.medical_conditions.split(',').map(item => item.trim()) : [],
        medications: formData.medications ? formData.medications.split(',').map(item => item.trim()) : [],
        allergies: formData.allergies ? formData.allergies.split(',').map(item => item.trim()) : []
      };

      // Send data to the API
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(patientData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to get recommendations');
      }

      const data = await response.json();
      setRecommendations(data);
      setActiveTab('results');
    } catch (err) {
      setError(err.message);
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle tab switching
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  // Function to render probiotic image
  const renderProbioticImage = (imagePath) => {
    if (!imagePath || imagePath === "") {
      // Return a placeholder if no image path is provided
      return (
        <div className="probiotic-image placeholder">
          <i className="fas fa-flask"></i>
        </div>
      );
    }
    
    return (
      <div className="probiotic-image">
        <img src={imagePath} alt="Probiotic product" />
      </div>
    );
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <h1>PrāṇaGut</h1>
          </div>
          <nav className="main-nav">
            <ul>
              <li className={activeTab === 'home' ? 'active' : ''}>
                <a href="#" onClick={() => handleTabChange('home')}>Home</a>
              </li>
              <li className={activeTab === 'assessment' ? 'active' : ''}>
                <a href="#" onClick={() => handleTabChange('assessment')}>Assessment</a>
              </li>
              <li className={activeTab === 'results' ? 'active' : ''}>
                <a href="#" onClick={() => handleTabChange('results')}>Recommendations</a>
              </li>
            </ul>
          </nav>
          <div className="profile-icon">
            <div className="profile-avatar">
              <i className="fas fa-user"></i>
            </div>
            <div className="profile-dropdown">
              <a href="#">My Profile</a>
              <a href="#">Settings</a>
              <a href="#">Logout</a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'home' && (
          <div className="home-tab">
            <div className="hero-section">
              <h1>Personalized Gut Health Solutions</h1>
              <p>Discover scientifically-backed probiotic recommendations based on your unique health profile.</p>
              <button className="cta-button" onClick={() => handleTabChange('assessment')}>Start Your Assessment</button>
            </div>
            
            <div className="features-section">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-flask"></i>
                </div>
                <h3>Science-Based Recommendations</h3>
                <p>Our recommendations are based on clinical research and peer-reviewed studies.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-fingerprint"></i>
                </div>
                <h3>Personalized For You</h3>
                <p>Receive probiotic recommendations tailored to your specific health needs.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-heartbeat"></i>
                </div>
                <h3>Holistic Approach</h3>
                <p>Get comprehensive lifestyle and dietary recommendations alongside probiotic suggestions.</p>
              </div>
            </div>
            
            <div className="how-it-works">
              <h2>How It Works</h2>
              <div className="steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <h3>Complete Assessment</h3>
                  <p>Share your health profile, symptoms, and concerns through our secure assessment.</p>
                </div>
                
                <div className="step">
                  <div className="step-number">2</div>
                  <h3>Get Recommendations</h3>
                  <p>Our algorithm analyzes your information to create personalized recommendations.</p>
                </div>
                
                <div className="step">
                  <div className="step-number">3</div>
                  <h3>Implement & Track</h3>
                  <p>Follow your custom plan and track your progress for optimal gut health.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'assessment' && (
          <div className="assessment-tab">
            <div className="page-header">
              <h1>Health Assessment</h1>
              <p>Please provide your information to receive personalized probiotic recommendations</p>
            </div>
            
            <div className="assessment-form-container">
              <form onSubmit={handleSubmit}>
                <div className="form-section">
                  <h2>Personal Information</h2>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="age">Age</label>
                      <input
                        type="number"
                        id="age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="gender">Gender</label>
                    <select
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Non-binary">Non-binary</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-section">
                  <h2>Health Information</h2>
                  <div className="form-group">
                    <label htmlFor="symptoms">Main Health Concerns</label>
                    <textarea
                      id="symptoms"
                      name="symptoms"
                      value={formData.symptoms}
                      onChange={handleChange}
                      placeholder="Describe your primary health concerns or symptoms"
                      required
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label htmlFor="digestive_symptoms">Digestive Symptoms</label>
                    <textarea
                      id="digestive_symptoms"
                      name="digestive_symptoms"
                      value={formData.digestive_symptoms}
                      onChange={handleChange}
                      placeholder="Describe any digestive symptoms you experience"
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label htmlFor="medical_conditions">Medical Conditions (comma-separated)</label>
                    <input
                      type="text"
                      id="medical_conditions"
                      name="medical_conditions"
                      value={formData.medical_conditions}
                      onChange={handleChange}
                      placeholder="e.g., IBS, hypertension, diabetes"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="medications">Medications (comma-separated)</label>
                      <input
                        type="text"
                        id="medications"
                        name="medications"
                        value={formData.medications}
                        onChange={handleChange}
                        placeholder="List current medications"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="allergies">Allergies (comma-separated)</label>
                      <input
                        type="text"
                        id="allergies"
                        name="allergies"
                        value={formData.allergies}
                        onChange={handleChange}
                        placeholder="List any allergies"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h2>Lifestyle Information</h2>
                  <div className="form-group">
                    <label htmlFor="dietary_restrictions">Dietary Restrictions</label>
                    <input
                      type="text"
                      id="dietary_restrictions"
                      name="dietary_restrictions"
                      value={formData.dietary_restrictions}
                      onChange={handleChange}
                      placeholder="e.g., vegan, gluten-free, lactose intolerant"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="stress_level">Stress Level (1-10)</label>
                    <input
                      type="range"
                      id="stress_level"
                      name="stress_level"
                      min="1"
                      max="10"
                      value={formData.stress_level || 5}
                      onChange={handleChange}
                    />
                    <div className="range-labels">
                      <span>Low</span>
                      <span>Moderate</span>
                      <span>High</span>
                    </div>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="submit-button" disabled={isLoading}>
                    {isLoading ? 'Processing...' : 'Get Your Recommendations'}
                  </button>
                </div>
              </form>
            </div>

            {error && (
              <div className="error-message">
                <h3>Error</h3>
                <p>{error}</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'results' && (
          <div className="results-tab">
            {recommendations ? (
              <div className="recommendations">
                <div className="page-header">
                  <h1>Your Personalized Recommendations</h1>
                  <p>Based on your health assessment, we've created the following personalized plan</p>
                </div>
                
                <div className="recommendations-grid">
                  <div className="recommendations-card">
                    <div className="card-header">
                      <i className="fas fa-clipboard-check"></i>
                      <h2>Identified Health Concerns</h2>
                    </div>
                    <ul className="concerns-list">
                      {recommendations.identified_health_concerns.map((concern, index) => (
                        <li key={index}>{concern}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="recommendations-card summary-card">
                    <div className="card-header">
                      <i className="fas fa-check-circle"></i>
                      <h2>Summary</h2>
                    </div>
                    <p>{recommendations.summary}</p>
                  </div>
                </div>
                
                <div className="section-header">
                  <h2>Recommended Probiotics</h2>
                  <p>These probiotic products have been selected based on your unique health profile.</p>
                </div>
                
                <div className="probiotics-grid">
                  {recommendations.recommended_probiotics.map((probiotic, index) => (
                    <div key={index} className="probiotic-card">
                      <div className="probiotic-header">
                        <h3>{probiotic.brand_name}</h3>
                        <span className="evidence-badge">{probiotic.evidence_level}</span>
                      </div>
                      {renderProbioticImage(probiotic.image_path)}
                      <div className="probiotic-content">
                        <div className="probiotic-detail">
                          <h4>Strains</h4>
                          <p>{probiotic.probiotic_strain}</p>
                        </div>
                        <div className="probiotic-detail">
                          <h4>Rationale</h4>
                          <p>{probiotic.rationale}</p>
                        </div>
                        <div className="probiotic-detail">
                          <h4>Dosage</h4>
                          <p>{probiotic.dosage_guidance}</p>
                        </div>
                        <div className="probiotic-actions">
                          <button className="action-button secondary">
                            <i className="far fa-bookmark"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="section-header">
                  <h2>Lifestyle Recommendations</h2>
                  <p>Implementing these lifestyle changes alongside probiotics will optimize your gut health.</p>
                </div>
                
                <div className="lifestyle-recommendations">
                  <ul className="lifestyle-list">
                    {recommendations.lifestyle_recommendations.map((recommendation, index) => (
                      <li key={index}>
                        <i className="fas fa-check-circle"></i>
                        <span>{recommendation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Dietary Recommendations Section - New */}
                {recommendations.dietary_recommendations && recommendations.dietary_recommendations.length > 0 && (
                  <>
                    <div className="section-header">
                      <h2>Dietary Recommendations</h2>
                      <p>Follow these dietary guidelines to support your gut health and overall wellbeing.</p>
                    </div>
                    
                    <div className="lifestyle-recommendations">
                      <ul className="lifestyle-list">
                        {recommendations.dietary_recommendations.map((recommendation, index) => (
                          <li key={index}>
                            <i className="fas fa-utensils"></i>
                            <span>{recommendation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="no-results">
                <div className="no-results-message">
                  <i className="fas fa-exclamation-circle"></i>
                  <h2>No Recommendations Yet</h2>
                  <p>Please complete the health assessment to receive your personalized probiotic recommendations.</p>
                  <button className="cta-button" onClick={() => handleTabChange('assessment')}>
                    Go to Assessment
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>PrāṇaGut</h3>
            <p>Personalized probiotic recommendations based on scientific research and your unique health profile.</p>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Science</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Legal</h3>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Disclaimer</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Connect With Us</h3>
            <div className="social-icons">
              <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-twitter"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-linkedin-in"></i></a>
            </div>
            <p>Subscribe to our newsletter</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email" />
              <button type="submit"><i className="fas fa-paper-plane"></i></button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 PrāṇaGut. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;