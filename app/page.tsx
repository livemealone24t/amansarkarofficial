export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-content">
          <div className="logo">AMAN SARKAR</div>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#services">Services</a>
            <a
  href="/Aman-Sarkar-Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  Resume
</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
<section className="hero">
  <div className="container hero-content">

    <div className="hero-text">

      <p className="eyebrow">
        INVENTORY • OPERATIONS • AUTOMATION
      </p>

      <h1>
        Aman Sarkar
        <span>Inventory &amp; Operations Specialist</span>
      </h1>

      <p className="hero-description">
        I build practical systems that improve inventory,
reporting and everyday operations through data,
automation and process improvement.
      </p>

      <div className="hero-buttons">

        <a
          href="#projects"
          className="btn primary"
        >
          View My Work
        </a>

        <a
          href="/Aman-Sarkar-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn secondary"
        >
          Download Resume
        </a>

      </div>

      <div className="hero-highlights">

        <div>
          <strong>Inventory</strong>
          <span>Management</span>
        </div>

        <div>
          <strong>Excel</strong>
          <span>&amp; Google Sheets</span>
        </div>

        <div>
          <strong>Automation</strong>
          <span>Workflows</span>
        </div>

      </div>

    </div>

    <div className="hero-card">

      <div className="profile-photo">
        <img
          src="/profile.jpg"
          alt="Aman Sarkar - Inventory & Operations Professional"
        />
      </div>

      <h2>Aman Sarkar</h2>

      <p>
        Inventory &amp; Operations Professional
      </p>

      <div className="quick-skills">
        <span>Inventory</span>
        <span>Excel</span>
        <span>Google Sheets</span>
        <span>Automation</span>
      </div>

    </div>

  </div>
</section>

     {/* About */}
<section id="about" className="section">
  <div className="container">
    <p className="section-label">ABOUT ME</p>

    <h2 className="section-title">
      Building better operations through experience, data and automation.
    </h2>

    <p className="section-text">
      I am an Inventory &amp; Operations Professional with hands-on
      experience in plant operations, inventory control, stock coordination,
      dispatch planning, stock reconciliation, operational reporting and
      team coordination.
    </p>

    <p className="section-text">
      In my current work, I combine operational knowledge with technology
      to improve everyday workflows. I work with Microsoft Excel, Google
      Sheets and Google Apps Script to create automated inventory,
      reporting and challan workflows that reduce repetitive manual work
      and improve operational accuracy.
    </p>

    <p className="section-text">
      My professional experience also includes plant operations, quality
      control, engineering, customer service and business ownership. This
      combination has helped me develop a practical approach to solving
      operational problems and improving processes.
    </p>
  </div>
</section>

      {/* Experience */}
<section id="experience" className="section section-alt">
  <div className="container">
    <p className="section-label">EXPERIENCE</p>

    <h2 className="section-title">
      A career built across operations, inventory and technology.
    </h2>

    <div className="timeline">

      {/* Plant Supervisor */}
      <div className="timeline-item">
        <div className="timeline-date">SEP 2025 — PRESENT</div>

        <div className="timeline-content">
          <p className="company">MEADOWKART PRIVATE LIMITED</p>

          <h3>Plant Supervisor</h3>

          <p>
            Supervised daily plant operations and production workflow,
            managed manpower allocation and shift coordination, and
            monitored operational performance to maintain workflow
            efficiency and process continuity.
          </p>

          <div className="experience-tags">
            <span>Plant Operations</span>
            <span>Team Coordination</span>
            <span>Workflow Management</span>
          </div>
        </div>
      </div>

      {/* Inventory Controller */}
      <div className="timeline-item">
        <div className="timeline-date">SEP 2025 — PRESENT</div>

        <div className="timeline-content">
          <p className="company">MEADOWKART PRIVATE LIMITED</p>

          <h3>Inventory Controller</h3>

          <p>
            Managed inventory operations and stock coordination across
            multiple franchise locations. Handled live stock tracking,
            dispatch planning, stock reconciliation and inventory
            monitoring using Google Sheets and automated reporting
            methods.
          </p>

          <p>
            Built automated inventory and challan systems to reduce
            manual work and improve operational accuracy.
          </p>

          <div className="experience-tags">
            <span>Inventory Management</span>
            <span>Google Sheets</span>
            <span>Automation</span>
            <span>Stock Reconciliation</span>
          </div>
        </div>
      </div>

      {/* Plant Shift In-Charge */}
      <div className="timeline-item">
        <div className="timeline-date">JAN 2025 — AUG 2025</div>

        <div className="timeline-content">
          <p className="company">MEADOWKART PRIVATE LIMITED</p>

          <h3>Plant Shift In-Charge</h3>

          <p>
            Handled shift operations, monitored production activities,
            coordinated team members, managed shift reporting and
            supported workflow optimization and operational planning.
          </p>

          <div className="experience-tags">
            <span>Shift Operations</span>
            <span>Team Coordination</span>
            <span>Reporting</span>
          </div>
        </div>
      </div>

      {/* Plant Executive */}
      <div className="timeline-item">
        <div className="timeline-date">JUL 2024 — DEC 2024</div>

        <div className="timeline-content">
          <p className="company">MEADOWKART PRIVATE LIMITED</p>

          <h3>Plant Executive</h3>

          <p>
            Supported plant operations and production coordination,
            maintained operational reports and inventory records,
            assisted in stock monitoring and workflow documentation,
            and coordinated with teams for smooth production activities.
          </p>

          <div className="experience-tags">
            <span>Plant Operations</span>
            <span>Inventory Records</span>
            <span>Reporting</span>
          </div>
        </div>
      </div>

      {/* Customer Service */}
      <div className="timeline-item">
        <div className="timeline-date">MAY 2022 — APR 2024</div>

        <div className="timeline-content">
          <p className="company">RNFI SERVICES LIMITED</p>

          <h3>Customer Service Executive</h3>

          <p>
            Worked in customer service operations and support.
          </p>

          <div className="experience-tags">
            <span>Customer Support</span>
            <span>Customer Service</span>
          </div>
        </div>
      </div>

      {/* Senior Assistant QC */}
      <div className="timeline-item">
        <div className="timeline-date">JUN 2021 — DEC 2021</div>

        <div className="timeline-content">
          <p className="company">HERO MOTOCORP</p>

          <h3>Senior Assistant QC</h3>

          <p>
            Worked in quality-control operations within the
            manufacturing environment.
          </p>

          <div className="experience-tags">
            <span>Quality Control</span>
            <span>Manufacturing</span>
          </div>
        </div>
      </div>

      {/* Senior Engineer */}
      <div className="timeline-item">
        <div className="timeline-date">AUG 2019 — MAR 2021</div>

        <div className="timeline-content">
          <p className="company">KGN MOTORS</p>

          <h3>Senior Engineer</h3>

          <p>
            Worked in an engineering and automotive operations
            environment.
          </p>

          <div className="experience-tags">
            <span>Engineering</span>
            <span>Automotive Operations</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
{/* Skills */}
<section id="skills" className="section">
  <div className="container">
    <p className="section-label">EXPERTISE</p>

    <h2 className="section-title">
      Skills I use to manage operations and build practical solutions.
    </h2>

    <div className="skills-grid">

      <div className="skill-card">
        <p className="skill-number">01</p>
        <h3>Inventory &amp; Operations</h3>

        <ul>
          <li>Inventory Management</li>
          <li>Stock Monitoring</li>
          <li>Stock Reconciliation</li>
          <li>Plant Operations</li>
          <li>Dispatch Coordination</li>
          <li>Process Improvement</li>
        </ul>
      </div>

      <div className="skill-card">
        <p className="skill-number">02</p>
        <h3>Excel &amp; Data Management</h3>

        <ul>
          <li>Advanced Microsoft Excel</li>
          <li>Microsoft Word</li>
          <li>Inventory Reporting</li>
          <li>Data Organization</li>
          <li>Operational Reports</li>
          <li>Data Analysis</li>
        </ul>
      </div>

      <div className="skill-card">
        <p className="skill-number">03</p>
        <h3>Automation &amp; Google Workspace</h3>

        <ul>
          <li>Google Sheets</li>
          <li>Google Apps Script</li>
          <li>Workflow Automation</li>
          <li>Automated Reporting</li>
          <li>Challan Automation</li>
          <li>Process Automation</li>
        </ul>
      </div>

      <div className="skill-card">
        <p className="skill-number">04</p>
        <h3>Leadership &amp; Coordination</h3>

        <ul>
          <li>Team Leadership</li>
          <li>Teamwork</li>
          <li>Manpower Coordination</li>
          <li>Shift Coordination</li>
          <li>Operational Monitoring</li>
          <li>Customer Service</li>
        </ul>
      </div>

      <div className="skill-card">
        <p className="skill-number">05</p>
        <h3>Design &amp; Documentation</h3>

        <ul>
          <li>Adobe Photoshop</li>
          <li>CorelDRAW</li>
          <li>Microsoft Word</li>
          <li>Documentation</li>
          <li>Workflow Documentation</li>
        </ul>
      </div>

      <div className="skill-card">
        <p className="skill-number">06</p>
        <h3>Additional Professional Skills</h3>

        <ul>
          <li>Quality Control</li>
          <li>Engineering Operations</li>
          <li>Packaging</li>
          <li>Business Ownership</li>
          <li>Customer Support</li>
          <li>Trade Execution</li>
        </ul>
      </div>

    </div>
  </div>
</section>

      {/* Projects */}
<section id="projects" className="section section-alt">
  <div className="container">
    <p className="section-label">SELECTED WORK</p>

    <h2 className="section-title">
      Practical systems I have built to solve real operational problems.
    </h2>

    <p className="section-text">
      My portfolio focuses on practical inventory, reporting and
      automation solutions designed to reduce repetitive work,
      improve visibility and make day-to-day operations easier to manage.
    </p>

    <div className="projects-grid">

      {/* Project 01 */}
      <div className="project-card">
        <div className="project-top">
          <p className="project-number">01</p>
          <span className="project-status">AUTOMATION</span>
        </div>

        <h3>Automated Inventory Dashboard</h3>

        <p>
          Designed an inventory dashboard to organize operational
          information and provide a clearer view of stock and
          inventory activity.
        </p>

        <div className="project-tools">
          <span>Google Sheets</span>
          <span>Dashboard</span>
          <span>Automation</span>
        </div>

        <a
  href="/projects/inventory-dashboard"
  className="project-link"
>
  View Project →
</a>
      </div>

      {/* Project 02 */}
      <div className="project-card">
        <div className="project-top">
          <p className="project-number">02</p>
          <span className="project-status">WORKFLOW</span>
        </div>

        <h3>Automated Return Challan System</h3>

        <p>
          Built a date-based workflow that retrieves relevant
          inventory return information and prepares a structured
          return challan.
        </p>

        <div className="project-tools">
          <span>Google Sheets</span>
          <span>Apps Script</span>
          <span>Automation</span>
        </div>

<a
  href="/projects/return-operations"
  className="project-link"
>
  View Project →
</a>
      </div>

      {/* Project 03 */}
      <div className="project-card">
        <div className="project-top">
          <p className="project-number">03</p>
          <span className="project-status">DOCUMENT</span>
        </div>

        <h3>PDF &amp; Email Automation</h3>

        <p>
          Developed an automated workflow for generating operational
          documents and preparing them for email distribution.
        </p>

        <div className="project-tools">
          <span>Apps Script</span>
          <span>PDF</span>
          <span>Email</span>
        </div>

        <a
  href="/projects/return-email-automation"
  className="project-link"
>
  View Project →
</a>
      </div>

      {/* Project 04 */}
      <div className="project-card">
        <div className="project-top">
          <p className="project-number">04</p>
          <span className="project-status">SECURITY</span>
        </div>

        <h3>Date-Based Sheet Protection</h3>

        <p>
          Created a Google Sheets automation that controls editable
          areas according to the current date and protects previous
          operational data.
        </p>

        <div className="project-tools">
          <span>Google Sheets</span>
          <span>Apps Script</span>
          <span>Protection</span>
        </div>

        <a
  href="/projects/sheet-protection-automation"
  className="project-link"
>
  View Project →
</a> 
      </div>

      {/* Project 05 */}
      <div className="project-card">
        <div className="project-top">
          <p className="project-number">05</p>
          <span className="project-status">INVENTORY</span>
        </div>

        <h3>S2D Inventory Management</h3>

        <p>
          Structured an inventory monitoring workflow for multiple
          S2D locations covering stock tracking, reporting and
          operational coordination.
        </p>

        <div className="project-tools">
          <span>Inventory</span>
          <span>Google Sheets</span>
          <span>Reporting</span>
        </div>

        <button className="project-link">
          View Project →
        </button>
      </div>

      {/* Project 06 */}
      <div className="project-card">
        <div className="project-top">
          <p className="project-number">06</p>
          <span className="project-status">REPORTING</span>
        </div>

        <h3>Automated Inventory Reporting</h3>

        <p>
          Developed structured reporting workflows to organize
          inventory information and reduce repetitive manual
          reporting tasks.
        </p>

        <div className="project-tools">
          <span>Excel</span>
          <span>Google Sheets</span>
          <span>Reporting</span>
        </div>

        <button className="project-link">
          View Project →
        </button>
      </div>

    </div>
  </div>
</section>
{/* Education */}
<section id="education" className="section">
  <div className="container">
    <p className="section-label">EDUCATION</p>

    <h2 className="section-title">
      Education &amp; Academic Background
    </h2>

    <div className="education-grid">

      <div className="education-card">
        <div className="education-year">2023 — PRESENT</div>

        <p className="education-type">MASTER'S DEGREE</p>

        <h3>English Language &amp; Literature</h3>

        <p>
          Sree Chaitanya College — India
        </p>

        <span className="education-status">
          Pursuing
        </span>
      </div>

      <div className="education-card">
        <div className="education-year">2022</div>

        <p className="education-type">HONS</p>

        <h3>English Language &amp; Literature</h3>

        <p>
          Sree Chaitanya College — India
        </p>

        <span className="education-status">
          Grade: A+
        </span>
      </div>

      <div className="education-card">
        <div className="education-year">2020</div>

        <p className="education-type">ITI</p>

        <h3>Industrial Training</h3>

        <p>
          Government Industrial Training Institute — India
        </p>

        <span className="education-status">
          Grade: A+
        </span>
      </div>

      <div className="education-card">
        <div className="education-year">2022 — 2024</div>

        <p className="education-type">DCMS &amp; ED</p>

        <h3>Medical / Clinical Assistant</h3>

        <p>
          IIHT Gobardanga
        </p>

        <span className="education-status">
          Grade: A+
        </span>
      </div>

      <div className="education-card">
        <div className="education-year">2018</div>

        <p className="education-type">HIGHER SECONDARY</p>

        <h3>General Studies</h3>

        <p>
          Parfullanagar VidyaMandir
        </p>

        <span className="education-status">
          Grade: A+
        </span>
      </div>

      <div className="education-card">
        <div className="education-year">2016</div>

        <p className="education-type">SECONDARY EDUCATION</p>

        <h3>General Studies</h3>

        <p>
          Nagarukhra High School
        </p>

        <span className="education-status">
          Grade: A
        </span>
      </div>

    </div>
  </div>
</section>

{/* Services */}
<section id="services" className="section section-alt">
  <div className="container">
    <p className="section-label">WHAT I CAN DO</p>

    <h2 className="section-title">
      Practical skills that can be turned into practical solutions.
    </h2>

    <p className="section-text">
      I can help businesses organize operational data, improve
      inventory workflows and automate repetitive spreadsheet-based
      processes.
    </p>

    <div className="services-grid">

      <div className="service-card">
        <p className="service-number">01</p>

        <h3>Excel Solutions</h3>

        <p>
          Build structured Excel workbooks, reports, formulas and
          operational tracking systems for everyday business use.
        </p>

        <div className="service-tags">
          <span>Advanced Excel</span>
          <span>Reports</span>
          <span>Data Management</span>
        </div>
      </div>

      <div className="service-card">
        <p className="service-number">02</p>

        <h3>Google Sheets Automation</h3>

        <p>
          Create automated Google Sheets workflows for tracking,
          reporting, data management and repetitive operational tasks.
        </p>

        <div className="service-tags">
          <span>Google Sheets</span>
          <span>Apps Script</span>
          <span>Automation</span>
        </div>
      </div>

      <div className="service-card">
        <p className="service-number">03</p>

        <h3>Inventory Systems</h3>

        <p>
          Design practical inventory tracking workflows for stock
          monitoring, reconciliation, dispatch, returns and reporting.
        </p>

        <div className="service-tags">
          <span>Inventory</span>
          <span>Stock Control</span>
          <span>Reporting</span>
        </div>
      </div>

      <div className="service-card">
        <p className="service-number">04</p>

        <h3>Dashboard &amp; Reporting</h3>

        <p>
          Turn operational data into structured dashboards and
          management reports that make information easier to understand.
        </p>

        <div className="service-tags">
          <span>Dashboards</span>
          <span>KPIs</span>
          <span>Analytics</span>
        </div>
      </div>

      <div className="service-card">
        <p className="service-number">05</p>

        <h3>Process Automation</h3>

        <p>
          Identify repetitive manual processes and create practical
          automated workflows to improve efficiency and reduce manual work.
        </p>

        <div className="service-tags">
          <span>Workflow</span>
          <span>Apps Script</span>
          <span>Process Improvement</span>
        </div>
      </div>

      <div className="service-card">
        <p className="service-number">06</p>

        <h3>Operational Support</h3>

        <p>
          Apply practical experience in plant operations, inventory,
          team coordination, reporting and workflow management.
        </p>

        <div className="service-tags">
          <span>Operations</span>
          <span>Team Coordination</span>
          <span>Inventory</span>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* Contact */}
<section id="contact" className="section contact-section">
  <div className="container">
    <p className="section-label">CONTACT</p>

    <h2 className="section-title">
      Let&apos;s connect.
    </h2>

    <p className="section-text">
      Whether you are a recruiter, potential employer or someone
      looking for help with inventory, Excel, Google Sheets or
      operational automation, I&apos;d be happy to connect.
    </p>

    <div className="contact-links">

      <a
        href="mailto:livemealone24t@gmail.com"
        className="contact-item"
      >
        <span className="contact-label">EMAIL</span>
        <span>livemealone24t@gmail.com</span>
      </a>

      <a
        href="tel:+917031436154"
        className="contact-item"
      >
        <span className="contact-label">PHONE</span>
        <span>+91 70314 36154</span>
      </a>

      <a
        href="https://www.linkedin.com/in/aman-sarkar-4336463b0"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-item"
      >
        <span className="contact-label">LINKEDIN</span>
        <span>View LinkedIn Profile →</span>
      </a>

    </div>

    <div className="contact-actions">
      <a
        href="mailto:livemealone24t@gmail.com"
        className="btn primary"
      >
        Email Me
      </a>

      <a
        href="https://www.linkedin.com/in/aman-sarkar-4336463b0"
        target="_blank"
        rel="noopener noreferrer"
        className="btn secondary"
      >
        LinkedIn
      </a>
      <a
  href="/Aman-Sarkar-Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="btn secondary"
>
  View Resume
</a>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer>
        <div className="container footer-content">
          <p>© 2026 Aman Sarkar. All rights reserved.</p>

          <p>Inventory • Operations • Automation</p>
        </div>
      </footer>
    </main>
  );
}