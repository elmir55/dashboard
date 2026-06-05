import "../styles/Dashboard.scss";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Admin Panel</h2>

        <ul>
          <li>Dashboard</li>
          <li>Employees</li>
          <li>Analytics</li>
          <li>Settings</li>
        </ul>
      </aside>

      <main className="content">
        <header>
          <h1>Dashboard Overview</h1>
        </header>

        <section className="cards">
          <div className="card">
            <h3>Total Employees</h3>
            <p>1,248</p>
          </div>

          <div className="card">
            <h3>Revenue</h3>
            <p>$52,340</p>
          </div>

          <div className="card">
            <h3>Projects</h3>
            <p>84</p>
          </div>

          <div className="card">
            <h3>Tasks</h3>
            <p>239</p>
          </div>
        </section>

        <section className="table-section">
          <h2>Employees</h2>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Position</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>John Smith</td>
                <td>Frontend Developer</td>
                <td>Active</td>
              </tr>

              <tr>
                <td>Sarah Johnson</td>
                <td>UI Designer</td>
                <td>Active</td>
              </tr>

              <tr>
                <td>Michael Brown</td>
                <td>Backend Developer</td>
                <td>On Leave</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;