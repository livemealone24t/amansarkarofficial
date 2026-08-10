export default function ReturnOperationsProject() {
  return (
    <main className="project-detail">

      {/* Project Header */}
      <section className="project-hero">
        <div className="container">

          <p className="section-label">
            PROJECT 02 • RETURN AUTOMATION
          </p>

          <h1>
            Automated Return
            <span>Operations System</span>
          </h1>

          <p className="project-intro">
            A structured return-management workflow combining
            operational monitoring, return analysis and standardized
            return challan documentation.
          </p>

          <div className="project-meta">

            <div>
              <span>ROLE</span>
              <strong>Inventory &amp; Operations</strong>
            </div>

            <div>
              <span>TOOLS</span>
              <strong>Google Sheets • Automation</strong>
            </div>

            <div>
              <span>TYPE</span>
              <strong>Returns Management</strong>
            </div>

          </div>

        </div>
      </section>


      {/* Overview */}
      <section className="project-section">
        <div className="container project-two-column">

          <div>
            <p className="section-label">
              01 / OVERVIEW
            </p>

            <h2>
              Turning return activity into a structured workflow.
            </h2>
          </div>

          <div>

            <p>
              The system brings return monitoring and operational
              documentation into a structured workflow.
            </p>

            <p>
              A management dashboard provides visibility into return
              activity while the return challan provides a standardized
              operational record for individual store returns.
            </p>

          </div>

        </div>
      </section>


      {/* Challenge */}
      <section className="project-section project-dark">

        <div className="container project-two-column">

          <div>

            <p className="section-label">
              02 / CHALLENGE
            </p>

            <h2>
              Managing returns across multiple locations.
            </h2>

          </div>

          <div>

            <p>
              Return operations require monitoring quantities,
              locations and reasons while maintaining proper
              documentation for each return.
            </p>

            <p>
              Without a structured workflow, return information can
              become difficult to monitor and operational documents
              can require repetitive manual preparation.
            </p>

          </div>

        </div>

      </section>


      {/* Solution */}
      <section className="project-section">

        <div className="container">

          <p className="section-label">
            03 / SOLUTION
          </p>

          <h2 className="project-wide-title">
            A two-level return management workflow.
          </h2>

          <div className="feature-grid">

            <div className="feature">
              <span>01</span>

              <div>
                <h3>Return Monitoring</h3>

                <p>
                  Monitor return activity across stores using a
                  centralized management dashboard.
                </p>
              </div>
            </div>


            <div className="feature">
              <span>02</span>

              <div>
                <h3>Return Analysis</h3>

                <p>
                  Organize return quantities and return reasons to
                  identify operational patterns.
                </p>
              </div>
            </div>


            <div className="feature">
              <span>03</span>

              <div>
                <h3>Return Challan</h3>

                <p>
                  Generate a structured operational document containing
                  product, quantity, reason and store information.
                </p>
              </div>
            </div>


            <div className="feature">
              <span>04</span>

              <div>
                <h3>Operational Control</h3>

                <p>
                  Maintain a consistent process for documenting and
                  reviewing returned products.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* Workflow */}
      <section className="project-section project-dark">

        <div className="container">

          <p className="section-label">
            04 / WORKFLOW
          </p>

          <h2 className="project-wide-title">
            From store return to management visibility.
          </h2>

          <div className="workflow">

            <div>
              <strong>01</strong>
              <span>Store Return</span>
            </div>

            <div className="workflow-arrow">
              →
            </div>

            <div>
              <strong>02</strong>
              <span>Return Data</span>
            </div>

            <div className="workflow-arrow">
              →
            </div>

            <div>
              <strong>03</strong>
              <span>Return Challan</span>
            </div>

            <div className="workflow-arrow">
              →
            </div>

            <div>
              <strong>04</strong>
              <span>Management Dashboard</span>
            </div>

          </div>

        </div>

      </section>


      {/* Screenshots */}
      <section className="project-section">

        <div className="container">

          <p className="section-label">
            05 / PROJECT VISUALS
          </p>

          <h2>
            System Screenshots
          </h2>


          {/* Screenshot 01 */}

          <div className="project-screenshot">

            <div className="screenshot-label">

              <span>
                SCREENSHOT 01
              </span>

              <p>
                Return Operations Dashboard
              </p>

            </div>

            <img
              src="/return-dashboard.png"
              alt="Aman Sarkar Return Operations Dashboard"
            />

          </div>


          {/* Screenshot 02 */}

          <div className="project-screenshot">

            <div className="screenshot-label">

              <span>
                SCREENSHOT 02
              </span>

              <p>
                Return Product Challan
              </p>

            </div>

            <img
              src="/return-challan.png"
              alt="Aman Sarkar Return Product Challan"
            />

          </div>

        </div>

      </section>


      {/* Tools */}
      <section className="project-section project-dark">

        <div className="container">

          <p className="section-label">
            06 / TOOLS
          </p>

          <h2>
            Technology &amp; Skills
          </h2>

          <div className="tool-list">

            <span>
              Google Sheets
            </span>

            <span>
              Google Apps Script
            </span>

            <span>
              Inventory Management
            </span>

            <span>
              Return Management
            </span>

            <span>
              Automated Reporting
            </span>

            <span>
              Process Automation
            </span>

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