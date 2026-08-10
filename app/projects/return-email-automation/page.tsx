export default function ReturnEmailAutomationProject() {
  return (
    <main className="project-detail">

      {/* Project Header */}
      <section className="project-hero">
        <div className="container">

          <p className="section-label">
            PROJECT 03 • EMAIL AUTOMATION
          </p>

          <h1>
            Automated Return
            <span>Challan Email System</span>
          </h1>

          <p className="project-intro">
            An automated workflow that processes return information,
            prepares the return challan as a PDF attachment and sends
            the completed document through an automated email process.
          </p>

          <div className="project-meta">

            <div>
              <span>ROLE</span>
              <strong>Inventory &amp; Operations</strong>
            </div>

            <div>
              <span>TOOLS</span>
              <strong>Google Apps Script • Google Sheets</strong>
            </div>

            <div>
              <span>TYPE</span>
              <strong>Workflow Automation</strong>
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
              Automating the final step of an operational workflow.
            </h2>

          </div>

          <div>

            <p>
              The system connects return-product information with
              document generation and email delivery.
            </p>

            <p>
              Instead of manually preparing and sending each return
              challan, the workflow uses Google Apps Script to process
              the required information and deliver the completed
              document through email.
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
              Reducing repetitive document and email work.
            </h2>

          </div>

          <div>

            <p>
              Daily return operations can require preparing return
              documents and distributing them to multiple recipients.
            </p>

            <p>
              Repeating these steps manually can consume time and
              introduce inconsistencies in the communication process.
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
            A connected document-to-email workflow.
          </h2>

          <div className="feature-grid">

            <div className="feature">

              <span>01</span>

              <div>

                <h3>Return Data Processing</h3>

                <p>
                  The automation works with the return-product
                  information required for the daily process.
                </p>

              </div>

            </div>


            <div className="feature">

              <span>02</span>

              <div>

                <h3>PDF Document</h3>

                <p>
                  The return challan is prepared as a structured
                  document that can be attached to the email.
                </p>

              </div>

            </div>


            <div className="feature">

              <span>03</span>

              <div>

                <h3>Automated Email</h3>

                <p>
                  Google Apps Script handles the email submission
                  and distributes the generated return document.
                </p>

              </div>

            </div>


            <div className="feature">

              <span>04</span>

              <div>

                <h3>Standardized Communication</h3>

                <p>
                  A consistent email format is used to communicate
                  the daily return challan.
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
            From return information to delivered document.
          </h2>

          <div className="workflow">

            <div>
              <strong>01</strong>
              <span>Return Data</span>
            </div>

            <div className="workflow-arrow">
              →
            </div>

            <div>
              <strong>02</strong>
              <span>Challan Preparation</span>
            </div>

            <div className="workflow-arrow">
              →
            </div>

            <div>
              <strong>03</strong>
              <span>PDF Attachment</span>
            </div>

            <div className="workflow-arrow">
              →
            </div>

            <div>
              <strong>04</strong>
              <span>Email Submission</span>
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
            Automation in action.
          </h2>


          {/* Screenshot 01 */}

          <div className="project-screenshot">

            <div className="screenshot-label">

              <span>
                SCREENSHOT 01
              </span>

              <p>
                Google Apps Script Automation
              </p>

            </div>

            <img
              src="/return-email-automation.png"
              alt="Google Apps Script Return Email Automation"
            />

          </div>


          {/* Screenshot 02 */}

          <div className="project-screenshot">

            <div className="screenshot-label">

              <span>
                SCREENSHOT 02
              </span>

              <p>
                Automated Email Output
              </p>

            </div>

            <img
              src="/return-email-output.png"
              alt="Automated Return Challan Email Output"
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
              Google Apps Script
            </span>

            <span>
              Google Sheets
            </span>

            <span>
              PDF Generation
            </span>

            <span>
              Email Automation
            </span>

            <span>
              Inventory Management
            </span>

            <span>
              Workflow Automation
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