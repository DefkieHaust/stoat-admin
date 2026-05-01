import { Admin, Resource } from 'react-admin';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './theme';
import { authProvider } from './authProvider';
import { dataProvider } from './dataProvider';
import { Dashboard } from './Dashboard';
import { LoginPage } from './components/LoginPage';
import { Menu } from './components/Menu';
import { CustomLayout } from './components/CustomLayout';
import { usersList, usersShow, usersEdit } from './resources/users';
import { serversList, serversShow, serversEdit } from './resources/servers';
import { strikesList, strikesEdit, strikesCreate } from './resources/strikes';
import { reportsList, reportsEdit, reportsShow } from './resources/reports';
import { casesList, casesShow, casesEdit, casesCreate } from './resources/cases';
import { peopleList, peopleShow, peopleEdit, peopleCreate } from './resources/hr/people';
import { positionsList, positionsCreate } from './resources/hr/positions';
import { rolesList } from './resources/hr/roles';
import { changelogList, changelogCreate } from './resources/changelog';

export const App = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <Admin
      authProvider={authProvider}
      dataProvider={dataProvider}
      dashboard={Dashboard}
      loginPage={LoginPage}
      menu={Menu}
      layout={CustomLayout}
    >
      <Resource name="users" list={usersList} show={usersShow} edit={usersEdit} />
      <Resource name="servers" list={serversList} show={serversShow} edit={serversEdit} />
      <Resource name="strikes" list={strikesList} edit={strikesEdit} create={strikesCreate} />
      <Resource name="reports" list={reportsList} edit={reportsEdit} show={reportsShow} />
      <Resource name="cases" list={casesList} show={casesShow} edit={casesEdit} create={casesCreate} />
      <Resource name="hr/people" list={peopleList} show={peopleShow} edit={peopleEdit} create={peopleCreate} />
      <Resource name="hr/positions" list={positionsList} create={positionsCreate} />
      <Resource name="hr/roles" list={rolesList} />
      <Resource name="changelog" list={changelogList} create={changelogCreate} />
    </Admin>
  </ThemeProvider>
);