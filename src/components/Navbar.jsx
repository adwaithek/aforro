import SearchIcon from '@mui/icons-material/Search';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

function Navbar() {
  return (
    <div className="navbar">
      <h1>Dashboard</h1>

      <div className="search-box">
        <SearchIcon />
        <input type="text" placeholder="Search here..." />
      </div>

      <div className="nav-right">
        <div className="language">
          🇺🇸 Eng (US)
          <KeyboardArrowDownIcon />
        </div>

        <div className="notification">
          <NotificationsNoneIcon />
          <span className="dot"></span>
        </div>

        <div className="profile">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
          />
          <div>
            <h4>Musfiq</h4>
            <p>Admin</p>
          </div>
          <KeyboardArrowDownIcon />
        </div>
      </div>
    </div>
  );
}

export default Navbar;