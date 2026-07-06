import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import Logo from "./ui/Logo";
import Button from "./ui/Button";
import inputStyles from "./ui/Input.module.css";
import styles from "./Navbar.module.css";

function Navbar({ onAskQuestion, searchValue, onSearchChange }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [localSearch, setLocalSearch] = useState("");

  const search = searchValue !== undefined ? searchValue : localSearch;
  const handleSearchChange = onSearchChange || setLocalSearch;

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Logo onClick={() => navigate("/")} />

        <div className={inputStyles.searchWrapper}>
          <input
            type="text"
            className={`${inputStyles.input} ${inputStyles.searchInput}`}
            placeholder="Search"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            style={{ paddingLeft: "12px" }}
          />
        </div>

        <div className={styles.actions}>
          {onAskQuestion && (
            <Button onClick={onAskQuestion} size="sm">
              Ask question
            </Button>
          )}
          <button type="button" className={styles.logout} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
