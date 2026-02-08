import LeadForm from '../components/LeadForm';
import '../styles/landing.css';

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <h1>Transform Your Business</h1>
        <p>Professional digital solutions tailored to your needs</p>
        <p>Let us help you grow your business with cutting-edge technology</p>
      </div>

      <div className="form-section">
        <LeadForm />
      </div>
    </div>
  );
}

export default LandingPage;
