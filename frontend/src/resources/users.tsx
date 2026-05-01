import { List, Datagrid, TextField, EmailField, Show, SimpleShowLayout, Edit, SimpleForm, TextInput, EditButton, Button, useRecordContext, SelectInput } from 'react-admin';
import { Box, Stack, Chip, FormControlLabel, Switch } from '@mui/material';
import { getToken } from '../authProvider';
import { useNotify, useRefresh } from 'react-admin';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const VerificationChip = () => {
  const record = useRecordContext();
  const status = record?.verification?.status;
  const isVerified = status === 'Verified';
  return <Chip label={status || 'Unknown'} color={isVerified ? 'success' : 'default'} size="small" />;
};

const StatusChip = () => {
  const record = useRecordContext();
  const isDisabled = record?.disabled;
  return <Chip label={isDisabled ? 'Suspended' : 'Active'} color={isDisabled ? 'error' : 'success'} size="small" />;
};

const SuspendedInput = () => {
  const record = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const suspend = event.target.checked;

    if (suspend) {
      const reason = prompt('Enter suspension reason:');
      if (!reason) {
        event.target.checked = false;
        return;
      }
      await fetch(`${API_URL}/api/users/${record.id}/suspend`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ reason }),
      });
      notify('User suspended');
    } else {
      await fetch(`${API_URL}/api/users/${record.id}/unsuspend`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      notify('User unsuspended');
    }
    refresh();
  };

  return (
    <FormControlLabel
      control={<Switch checked={record?.disabled || false} onChange={handleChange} />}
      label="Suspended"
    />
  );
};

export const usersList = () => (
  <List filters={[
    <TextInput key="id" source="id" label="Search by ID" alwaysOn />,
    <TextInput key="email" source="email" label="Search by Email" alwaysOn />,
    <SelectInput key="verification_status" source="verification_status" label="Verification" choices={[
      { id: 'Verified', name: 'Verified' },
      { id: 'Pending', name: 'Pending' },
      { id: 'Moving', name: 'Moving' },
    ]} />,
    <SelectInput key="status" source="status" label="Status" choices={[
      { id: 'Active', name: 'Active' },
      { id: 'Suspended', name: 'Suspended' },
    ]} />,
  ]}>
    <Datagrid rowClick="show">
      <TextField source="id" label="ID" />
      <EmailField source="email" />
      <VerificationChip />
      <StatusChip />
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

  const isSuspended = record?.disabled;
  const isVerified = record?.verification?.status === 'Verified';

  return (
    <Box sx={{ mt: 2 }}>
      <Stack direction="row" spacing={2}>
        {isSuspended ? (
          <Button label="Unsuspend" onClick={handleUnsuspend} variant="contained" color="warning" />
        ) : (
          <Button label="Suspend" onClick={handleSuspend} variant="contained" color="error" />
        )}
        {!isVerified && (
          <Button label="Verify" onClick={handleVerify} variant="contained" color="success" />
        )}
      </Stack>
    </Box>
  );
};

export const usersShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" label="ID" />
      <EmailField source="email" />
      <VerificationChip />
      <StatusChip />
      <UserActions />
    </SimpleShowLayout>
  </Show>
);

export const usersEdit = () => (
  <Edit>
    <SimpleForm>
      <TextField source="id" label="ID" disabled />
      <TextInput source="email" />
      <SuspendedInput />
    </SimpleForm>
  </Edit>
);