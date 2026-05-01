import { MenuItemLink, useSidebarState } from 'react-admin';
import { ListItemIcon, ListItemText } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import DnsIcon from '@mui/icons-material/Dns';
import GavelIcon from '@mui/icons-material/Gavel';
import ReportIcon from '@mui/icons-material/Report';
import FolderIcon from '@mui/icons-material/Folder';
import BadgeIcon from '@mui/icons-material/Badge';
import HistoryIcon from '@mui/icons-material/History';
import BusinessIcon from '@mui/icons-material/Business';
import SupervisedUserCircleIcon from '@mui/icons-material/SupervisedUserCircle';

export const Menu = () => {
  const [open] = useSidebarState();

  return (
    <div>
      <MenuItemLink to="/users" primaryText="Users" leftIcon={<PeopleIcon />} sidebarIsOpen={open} />
      <MenuItemLink to="/servers" primaryText="Servers" leftIcon={<DnsIcon />} sidebarIsOpen={open} />
      <MenuItemLink to="/strikes" primaryText="Strikes" leftIcon={<GavelIcon />} sidebarIsOpen={open} />
      <MenuItemLink to="/reports" primaryText="Reports" leftIcon={<ReportIcon />} sidebarIsOpen={open} />
      <MenuItemLink to="/cases" primaryText="Cases" leftIcon={<FolderIcon />} sidebarIsOpen={open} />
      <MenuItemLink to="/hr/people" primaryText="HR People" leftIcon={<BadgeIcon />} sidebarIsOpen={open} />
      <MenuItemLink to="/hr/positions" primaryText="HR Positions" leftIcon={<BusinessIcon />} sidebarIsOpen={open} />
      <MenuItemLink to="/hr/roles" primaryText="HR Roles" leftIcon={<SupervisedUserCircleIcon />} sidebarIsOpen={open} />
      <MenuItemLink to="/changelog" primaryText="Changelog" leftIcon={<HistoryIcon />} sidebarIsOpen={open} />
    </div>
  );
};