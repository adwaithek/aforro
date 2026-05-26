import DashboardIcon from '@mui/icons-material/Dashboard';
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import MessageIcon from '@mui/icons-material/Message';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';

const menuItems = [
  {
    label: 'Dashboard',
    icon: <DashboardIcon />,
    active: true,
  },
  {
    label: 'Leaderboard',
    icon: <LeaderboardIcon />,
  },
  {
    label: 'Order',
    icon: <ShoppingCartIcon />,
  },
  {
    label: 'Products',
    icon: <Inventory2Icon />,
  },
  {
    label: 'Sales Report',
    icon: <InsertChartIcon />,
  },
  {
    label: 'Messages',
    icon: <MessageIcon />,
  },
  {
    label: 'Settings',
    icon: <SettingsIcon />,
  },
  {
    label: 'Sign Out',
    icon: <LogoutIcon />,
  },
];

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <div className="logo-icon">⛓</div>
        <h2>Dabang</h2>
      </div>

      <div className="menu">
        {menuItems.map((item) => (
          <div
            key={item.label}
            className={`menu-item ${item.active ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <div className="pro-card">
        <div className="pro-icon">💲</div>
        <h3>Dabang Pro</h3>
        <p>Get access to all features on tetumbas</p>
        <button>Get Pro</button>
      </div>
    </div>
  );
}

export default Sidebar;