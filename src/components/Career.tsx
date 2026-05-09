import "./styles/Career.css";

const avmResponsibilities = [
  "Client relationship management",
  "Raising funds for events and collaboration",
  "Managed purchase and sales accounts",
];

const sgCorporateResponsibilities = [
  "Supported sales and business development for corporate mobility solutions",
  "Executed digital marketing campaigns to drive lead generation",
  "Collaborated with cross-functional teams to meet sales targets",
  "Conducted market research and client outreach to support growth initiatives",
];

const digitalMarketingResponsibilities = [
  "Social Media Management",
  "Content Strategy & Planning",
  "Content Creation & Publishing",
  "Audience Engagement & Community Management",
  "Online Reputation Management (ORM)",
  "Review Monitoring & Response Handling",
  "Search Engine Optimization (SEO)",
  "Performance Tracking & Analytics",
  "Campaign Management",
  "Cross-functional Coordination",
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Business Development Executive &amp; Jr. Account Manager</h4>
                <h5>AVM &amp; Associate</h5>
              </div>
              <h3>2023</h3>
            </div>
            <div className="career-role-body">
              <p className="career-responsibilities-label">Job responsibilities</p>
              <ul className="career-responsibilities">
                {avmResponsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Sales and Business Development Intern</h4>
                <h5>S G Corporate Mobility Pvt. Ltd.</h5>
              </div>
              <h3>2024</h3>
            </div>
            <div className="career-role-body">
              <p className="career-responsibilities-label">Job responsibilities</p>
              <ul className="career-responsibilities">
                {sgCorporateResponsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Digital Marketing Executive</h4>
                <h5>Square Yards</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <div className="career-role-body">
              <p className="career-responsibilities-label">Job responsibilities</p>
              <ul className="career-responsibilities">
                {digitalMarketingResponsibilities.map((heading) => (
                  <li key={heading}>{heading}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
