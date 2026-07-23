"use client";

import {
  LayoutDashboard,
  Users,
  UsersRound,
  FileText,
  Bell,
  User,
  MoreHorizontal,
} from "lucide-react";
import Icons from "../../../../themes/icons";
import styles from "./sidebar.module.scss";

const menuIcons = {
  dashboard: Icons.menu1,
  users: Icons.menu2,
  groups: Icons.menu3,
  documents: Icons.menu4,
  notifications: Icons.menu5,
  agents: Icons.meanu6,
  more: Icons.menu7,
};

const menus = Object.keys(menuIcons).map((id) => ({ id, icon: menuIcons[id] }));

export default function Sidebar({ activeMenu, setActiveMenu }) {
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
    ${activeMenu === menu.id && menu.id === "groups" ? styles.groupsActive : ""}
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
        <User size={20} />
      </div>
    </div>
  );
}
