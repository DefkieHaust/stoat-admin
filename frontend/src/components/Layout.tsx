import { LayoutProps, useLogout } from 'react-admin';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

export const Layout = ({ children }: LayoutProps) => {
  const logout = useLogout();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Stoat Admin
          </Typography>
          <Button color="inherit" onClick={() => logout()}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ flexGrow: 1, bgcolor: '#f5f5f5' }}>
        {children}
      </Box>
    </Box>
  );
};