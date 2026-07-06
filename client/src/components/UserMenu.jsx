import { useState, useRef, useEffect } from "react";
import { LogOut } from "lucide-react";
import Avatar from "./ui/Avatar";
import styles from "./UserMenu.module.css";

function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) return null;

  const displayName = user.fullName || user.nickname || "User";

  return (
    <div className={styles.menu} ref={ref}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <Avatar name={displayName} size="sm" />
        <span className={styles.name}>{displayName}</span>
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.info}>
            <div className={styles.fullName}>{displayName}</div>
            <div className={styles.email}>{user.email}</div>
          </div>
          <button type="button" className={styles.item} onClick={onLogout}>
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export default UserMenu;
