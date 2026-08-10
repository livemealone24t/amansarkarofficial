export default function SheetProtectionAutomationProject() {
  return (
    <main className="project-detail">

      {/* Project Header */}
      <section className="project-hero">
        <div className="container">

          <p className="section-label">
            PROJECT 04 • SHEET AUTOMATION
          </p>

          <h1>
            Date-Based Google Sheets
            <span>Protection Automation</span>
          </h1>

          <p className="project-intro">
            An automated Google Sheets workflow that controls data
            editing based on the current working date, keeping
            previous and future date blocks protected while allowing
            the required cells for the current day to remain editable.
          </p>

          <div className="project-meta">

            <div>
              <span>ROLE</span>
              <strong>Inventory &amp; Operations</strong>
            </div>

            <div>
              <span>TOOLS</span>
              <strong>Google Sheets • Apps Script</strong>
            </div>

            <div>
              <span>TYPE</span>
              <strong>Access Control Automation</strong>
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
              Keeping daily operational data controlled.
            </h2>

          </div>

          <div>

            <p>
              The system uses date-based logic to determine which
              section of an operational Google Sheet should remain
              editable.
            </p>

            <p>
              The current day's input area is made available for
              updates while previous and future date blocks remain
              protected.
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
              Preventing accidental changes to operational history.
            </h2>

          </div>

          <div>

            <p>
              Date-based inventory sheets contain multiple daily
              data blocks. Allowing unrestricted editing across the
              entire sheet can make previous records vulnerable to
              accidental changes.
            </p>

            <p>
              The workflow needed to keep the correct working area
              available while protecting historical and future data.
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
            Automatic protection based on the current date.
          </h2>

          <div className="feature-grid">

            <div className="feature">

              <span>01</span>

              <div>

                <h3>Current Date Detection</h3>

                <p>
                  The script identifies the current working date
                  and calculates the corresponding date block.
                </p>

              </div>

            </div>


            <div className="feature">

              <span>02</span>

              <div>

                <h3>Editable Current-Day Area</h3>

                <p>
                  Defined cells within the current date block remain
                  available for operational input.
                </p>

              </div>

            </div>


            <div className="feature">

              <span>03</span>

              <div>

                <h3>Historical Protection</h3>

                <p>
                  Previous date blocks remain protected to reduce
                  accidental changes to historical records.
                </p>

              </div>

            </div>


            <div className="feature">

              <span>04</span>

              <div>

                <h3>Future-Date Protection</h3>

                <p>
                  Future date blocks remain protected until they
                  become the active working date.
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
            04 / HOW IT WORKS
          </p>

          <h2 className="project-wide-title">
            The sheet automatically follows the working date.
          </h2>

          <div className="workflow">

            <div>
              <strong>01</strong>
              <span>Read Current Date</span>
            </div>

            <div className="workflow-arrow">
              →
            </div>

            <div>
              <strong>02</strong>
              <span>Calculate Date Block</span>
            </div>

            <div className="workflow-arrow">
              →
            </div>

            <div>
              <strong>03</strong>
              <span>Protect Sheet</span>
            </div>

            <div className="workflow-arrow">
              →
            </div>

            <div>
              <strong>04</strong>
              <span>Allow Current-Day Input</span>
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
            Automation &amp; Result.
          </h2>


          {/* Screenshot 01 */}

          <div className="project-screenshot">

            <div className="screenshot-label">

              <span>
                SCREENSHOT 01
              </span>

              <p>
                Apps Script Protection Logic
              </p>

            </div>

            <img
              src="/sheet-protection-script.png"
              alt="Google Apps Script date based sheet protection automation"
            />

          </div>


          {/* Screenshot 02 */}

          <div className="project-screenshot">

            <div className="screenshot-label">

              <span>
                SCREENSHOT 02
              </span>

              <p>
                Date-Based Protected Google Sheet
              </p>

            </div>

            <img
              src="/sheet-protection-result.png"
              alt="Date based Google Sheets protection result"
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
              Date-Based Automation
            </span>

            <span>
              Sheet Protection
            </span>

            <span>
              Access Control
            </span>

            <span>
              Inventory Operations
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