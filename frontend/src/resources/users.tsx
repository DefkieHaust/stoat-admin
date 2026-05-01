import { List, Datagrid, TextField, EmailField, BooleanField, Show, SimpleShowLayout, Edit, SimpleForm, TextInput, BooleanInput, EditButton, Button, useRecordContext } from 'react-admin';
import { Box, Stack } from '@mui/material';
import { getToken } from '../authProvider';
import { useNotify, useRefresh } from 'react-admin';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const usersList = () => (
  <List filters={[
    <TextInput key="email" source="email" label="Search by Email" alwaysOn />,
    <BooleanInput key="verified" source="verified" label="Verified" />,
    <BooleanInput key="disabled" source="disabled" label="Disabled" />,
  ]}>
    <Datagrid rowClick="show">
      <TextField source="id" label="ID" />
      <TextField source="name" />
      <EmailField source="email" />
      <BooleanField source="verified" />
      <BooleanField source="disabled" />
      <EditButton />
    </Datagrid>
  </List>
);

const UserActions = () => {
  const record = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();

  const handleSuspend = async () => {
    const reason = prompt('Enter suspension reason:');
    if (!reason) return;
    await fetch(`${API_URL}/api/users/${record.id}/suspend`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify({ reason, duration: '7d' }),
    });
    notify('User suspended');
    refresh();
  };

  const handleUnsuspend = async () => {
    await fetch(`${API_URL}/api/users/${record.id}/unsuspend`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    notify('User unsuspended');
    refresh();
  };

  const handleVerify = async () => {
    await fetch(`${API_URL}/api/users/${record.id}/verify`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify({ verified: true }),
    });
    notify('User verified');
    refresh();
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Stack direction="row" spacing={2}>
        <Button label="Suspend" onClick={handleSuspend} variant="contained" color="error" />
        <Button label="Unsuspend" onClick={handleUnsuspend} variant="contained" color="warning" />
        <Button label="Verify" onClick={handleVerify} variant="contained" color="success" />
      </Stack>
    </Box>
  );
};

export const usersShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" label="ID" />
      <TextField source="name" />
      <EmailField source="email" />
      <BooleanField source="verified" label="Verified" />
      <BooleanField source="disabled" label="Disabled" />
      <TextField source="suspended" label="Suspended" />
      <UserActions />
    </SimpleShowLayout>
  </Show>
);

export const usersEdit = () => (
  <Edit>
    <SimpleForm>
      <TextField source="id" label="ID" disabled />
      <TextInput source="name" />
      <TextInput source="email" />
      <BooleanInput source="verified" />
      <BooleanInput source="disabled" />
    </SimpleForm>
  </Edit>
);