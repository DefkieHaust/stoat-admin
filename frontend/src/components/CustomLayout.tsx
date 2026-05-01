import { AppBar as RaAppBar, Title, UserMenu, Layout as DefaultLayout } from 'react-admin';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';

const CustomAppBar = (props: any) => {
  const navigate = useNavigate();
  
  return (
    <RaAppBar {...props} userMenu={<UserMenu />}>
      <Box
        component="button"
        onClick={() => navigate('/')}
        sx={{
          display: 'flex',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'inherit',
          font: 'inherit',
          fontSize: '1.25rem',
          fontWeight: 500,
          marginRight: 'auto',
          padding: 0,
        }}
      >
        <HomeIcon sx={{ mr: 1 }} />
        <Title defaultTitle="Stoat Admin" />
      </Box>
    </RaAppBar>
  );
};

export const CustomLayout = (props: any) => (
  <DefaultLayout {...props} appBar={CustomAppBar} />
);