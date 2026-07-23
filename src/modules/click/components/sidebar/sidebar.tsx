"use client";

import Icons from "../../../../themes/icons";
import styles from "./sidebar.module.scss";

export type MenuId =
  | "dashboard"
  | "users"
  | "groups"
  | "documents"
  | "notifications"
  | "agents"
  | "more";

interface SidebarProps {
  activeMenu: MenuId;
  setActiveMenu: (menu: MenuId) => void;
}

const menuIcons: Record<MenuId, React.ReactNode> = {
  dashboard: Icons.menu1,
  users: Icons.menu2,
  groups: Icons.menu3,
  documents: Icons.menu4,
  notifications: Icons.menu5,
  agents: Icons.meanu6,
  more: Icons.menu7,
};

const menus = Object.keys(menuIcons).map((id) => ({
  id: id as MenuId,
  icon: menuIcons[id as MenuId],
}));

export default function Sidebar({
  activeMenu,
  setActiveMenu,
}: SidebarProps) {
  return (
    <div className={styles.sidebar}>
      <div className={styles.logoArea}>{Icons.logo}</div>

      <div className={styles.menuArea}>
        {menus.map((menu) => (
          <div
            key={menu.id}
            className={`
              ${styles.menuItem}
              ${activeMenu === menu.id ? styles.menuItemActive : ""}
              ${
                activeMenu === menu.id && menu.id === "groups"
                  ? styles.groupsActive
                  : ""
              }
            `}
            onClick={() => setActiveMenu(menu.id)}
            title={menu.id}
          >
            <div className={styles.menuItemIndicator} />
            {menu.icon}
          </div>
        ))}
      </div>

      <div className={styles.userAvatar}>
        <div className={styles.userIcon} />
      </div>
    </div>
  );
}
