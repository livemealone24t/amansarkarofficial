export default function InventoryDashboardProject() {
  return (
    <main className="project-detail">

      {/* Project Header */}
      <section className="project-hero">
        <div className="container">

          <p className="section-label">
            PROJECT 01 • INVENTORY AUTOMATION
          </p>

          <h1>
            Automated Inventory
            <span>Dashboard</span>
          </h1>

          <p className="project-intro">
            A practical inventory monitoring and reporting system
            designed to organize operational data and improve
            visibility across inventory activities.
          </p>

          <div className="project-meta">
            <div>
              <span>ROLE</span>
              <strong>Inventory Controller</strong>
            </div>

            <div>
              <span>TOOLS</span>
              <strong>Google Sheets • Apps Script</strong>
            </div>

            <div>
              <span>TYPE</span>
              <strong>Inventory &amp; Automation</strong>
            </div>
          </div>

        </div>
      </section>

      {/* Overview */}
      <section className="project-section">
        <div className="container project-two-column">

          <div>
            <p className="section-label">01 / OVERVIEW</p>

            <h2>
              Making inventory information easier to monitor.
            </h2>
          </div>

          <div>
            <p>
              The project focuses on creating a structured way to
              monitor inventory information and operational activity
              using spreadsheet-based tools.
            </p>

            <p>
              The system combines inventory tracking, reporting and
              automation to reduce repetitive manual work and make
              important information easier to access.
            </p>
          </div>

        </div>
      </section>

      {/* Problem */}
      <section className="project-section project-dark">
        <div className="container project-two-column">

          <div>
            <p className="section-label">02 / CHALLENGE</p>

            <h2>
              Reducing manual inventory monitoring.
            </h2>
          </div>

          <div>
            <p>
              Inventory operations involve continuously tracking
              stock information, coordinating multiple locations
              and preparing operational reports.
            </p>

            <p>
              Repetitive manual data handling can make monitoring
              slower and increase the possibility of operational
              errors.
            </p>
          </div>

        </div>
      </section>

      {/* Solution */}
      <section className="project-section">
        <div className="container project-two-column">

          <div>
            <p className="section-label">03 / SOLUTION</p>

            <h2>
              A structured and automated workflow.
            </h2>
          </div>

          <div>

            <div className="feature">
              <span>01</span>

              <div>
                <h3>Inventory Tracking</h3>

                <p>
                  Structured inventory information for easier
                  monitoring and operational review.
                </p>
              </div>
            </div>

            <div className="feature">
              <span>02</span>

              <div>
                <h3>Automated Reporting</h3>

                <p>
                  Reduced repetitive reporting work through
                  spreadsheet-based automation.
                </p>
              </div>
            </div>

            <div className="feature">
              <span>03</span>

              <div>
                <h3>Operational Visibility</h3>

                <p>
                  Organized information to support faster
                  monitoring and decision-making.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Workflow */}
      <section className="project-section project-dark">
        <div className="container">

          <p className="section-label">04 / WORKFLOW</p>

          <h2 className="project-wide-title">
            From operational data to actionable information.
          </h2>

          <div className="workflow">

            <div>
              <strong>01</strong>
              <span>Inventory Data</span>
            </div>

            <div className="workflow-arrow">→</div>

            <div>
              <strong>02</strong>
              <span>Data Processing</span>
            </div>

            <div className="workflow-arrow">→</div>

            <div>
              <strong>03</strong>
              <span>Automated Reporting</span>
            </div>

            <div className="workflow-arrow">→</div>

            <div>
              <strong>04</strong>
              <span>Operational Monitoring</span>
            </div>

          </div>

        </div>
      </section>

      {/* Tools */}
      <section className="project-section">
        <div className="container">

          <p className="section-label">05 / TOOLS</p>

          <h2>Technology &amp; Skills</h2>

          <div className="tool-list">
            <span>Google Sheets</span>
            <span>Google Apps Script</span>
            <span>Inventory Management</span>
            <span>Automated Reporting</span>
            <span>Data Management</span>
            <span>Process Improvement</span>
          </div>

        </div>
      </section>

      {/* Screenshots */}
<section className="project-section project-dark">
  <div className="container">

    <p className="section-label">06 / PROJECT VISUALS</p>

    <h2>System Screenshots</h2>

    {/* Screenshot 01 */}
    <div className="project-screenshot">
      <div className="screenshot-label">
        <span>SCREENSHOT 01</span>
        <p>Main Inventory Dashboard</p>
      </div>

      <img
        src="/inventory-dashboard.png"
        alt="Aman Sarkar - Inventory Dashboard"
      />
    </div>

    {/* Screenshot 02 */}
    <div className="project-screenshot">
      <div className="screenshot-label">
        <span>SCREENSHOT 02</span>
        <p>S2D Inventory Summary</p>
      </div>

      <img
        src="/inventory-location-summary.png"
        alt="S2D Inventory Summary"
      />
    </div>

  </div>
</section>

      {/* Back */}
      <section className="project-back">
        <div className="container">

          <a href="/#projects">
            ← Back to Projects
          </a>

        </div>
      </section>

    </main>
  );
}