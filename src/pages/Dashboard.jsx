import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import UserTable from '../components/UserTable';

import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import SellIcon from '@mui/icons-material/Sell';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  BarChart,
  Bar,
  Tooltip,
} from 'recharts';

const visitorData = [
  { name: 'Jan', red: 250, green: 320, purple: 300 },
  { name: 'Feb', red: 200, green: 350, purple: 280 },
  { name: 'Mar', red: 150, green: 300, purple: 240 },
  { name: 'Apr', red: 130, green: 250, purple: 200 },
  { name: 'May', red: 220, green: 210, purple: 210 },
  { name: 'Jun', red: 300, green: 230, purple: 260 },
  { name: 'Jul', red: 350, green: 280, purple: 300 },
  { name: 'Aug', red: 330, green: 300, purple: 310 },
  { name: 'Sep', red: 290, green: 320, purple: 280 },
  { name: 'Oct', red: 240, green: 280, purple: 220 },
];

const revenueData = [
  { day: 'Mon', online: 14, offline: 13 },
  { day: 'Tue', online: 17, offline: 12 },
  { day: 'Wed', online: 6, offline: 22 },
  { day: 'Thu', online: 16, offline: 7 },
  { day: 'Fri', online: 12, offline: 11 },
  { day: 'Sat', online: 17, offline: 14 },
  { day: 'Sun', online: 20, offline: 11 },
];

const satisfactionData = [
  { name: '1', blue: 8, green: 16 },
  { name: '2', blue: 10, green: 14 },
  { name: '3', blue: 5, green: 15 },
  { name: '4', blue: 5, green: 13 },
  { name: '5', blue: 6, green: 16 },
  { name: '6', blue: 6, green: 12 },
  { name: '7', blue: 9, green: 18 },
];

const targetData = [
  { month: 'Jan', target: 14, reality: 10 },
  { month: 'Feb', target: 13, reality: 9 },
  { month: 'Mar', target: 16, reality: 7 },
  { month: 'Apr', target: 13, reality: 10 },
  { month: 'May', target: 18, reality: 12 },
  { month: 'Jun', target: 17, reality: 12 },
];

const volumeData = [
  { name: '1', volume: 16, service: 9 },
  { name: '2', volume: 19, service: 10 },
  { name: '3', volume: 16, service: 5 },
  { name: '4', volume: 15, service: 6 },
  { name: '5', volume: 11, service: 5 },
  { name: '6', volume: 12, service: 7 },
];

function Dashboard() {
  return (
    <div className="app-container">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-grid">
          <div className="sales-summary">
            <div className="section-header">
              <div>
                <h2>Today's Sales</h2>
                <p>Sales Summary</p>
              </div>

              <button className="export-btn">Export</button>
            </div>

            <div className="stats-grid">
              <StatCard
                icon={<ShoppingBagIcon />}
                value="$1k"
                title="Total Sales"
                subtitle="+8% from yesterday"
                bgColor="#fde7ec"
              />

              <StatCard
                icon={<ReceiptLongIcon />}
                value="300"
                title="Total Order"
                subtitle="+5% from yesterday"
                bgColor="#fff3d9"
              />

              <StatCard
                icon={<SellIcon />}
                value="5"
                title="Product Sold"
                subtitle="+1.2% from yesterday"
                bgColor="#dcfce7"
              />

              <StatCard
                icon={<PersonAddIcon />}
                value="8"
                title="New Customers"
                subtitle="0.5% from yesterday"
                bgColor="#f3e8ff"
              />
            </div>
          </div>

          <ChartCard title="Visitor Insights">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={visitorData}>
                <XAxis dataKey="name" />
                <Tooltip />
                <Line dataKey="red" stroke="#ef4444" strokeWidth={3} />
                <Line dataKey="green" stroke="#22c55e" strokeWidth={3} />
                <Line dataKey="purple" stroke="#a855f7" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Total Revenue">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueData}>
                <XAxis dataKey="day" />
                <Tooltip />
                <Bar dataKey="online" fill="#2563eb" />
                <Bar dataKey="offline" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Customer Satisfaction">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={satisfactionData}>
                <Tooltip />
                <Line dataKey="blue" stroke="#2563eb" strokeWidth={3} />
                <Line dataKey="green" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Target vs Reality">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={targetData}>
                <XAxis dataKey="month" />
                <Tooltip />
                <Bar dataKey="reality" fill="#10b981" />
                <Bar dataKey="target" fill="#facc15" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <div className="products-card">
            <h3>Top Products</h3>

            <div className="product-row">
              <span>Home Decor Range</span>
              <div className="progress blue"></div>
              <span>45%</span>
            </div>

            <div className="product-row">
              <span>Disney Princess Pink Bag</span>
              <div className="progress green"></div>
              <span>29%</span>
            </div>

            <div className="product-row">
              <span>Bathroom Essentials</span>
              <div className="progress purple"></div>
              <span>18%</span>
            </div>

            <div className="product-row">
              <span>Apple Smartwatches</span>
              <div className="progress orange"></div>
              <span>25%</span>
            </div>
          </div>

          <div className="map-card">
            <h3>Sales Mapping by Country</h3>
            <div className="map-placeholder">🌍</div>
          </div>

          <ChartCard title="Volume vs Service Level">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={volumeData}>
                <Tooltip />
                <Bar dataKey="volume" fill="#2563eb" />
                <Bar dataKey="service" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <UserTable />
      </div>
    </div>
  );
}

export default Dashboard;