import { List, Datagrid, TextField, Show, SimpleShowLayout, Edit, SimpleForm, TextInput, EditButton, DeleteButton, useRecordContext, useNotify, useRefresh, Button } from 'react-admin';
import { Box } from '@mui/material';
import { getToken } from '../authProvider';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const serversList = () => (
  <List filters={[
    <TextInput key="name" source="name" label="Search by Name" alwaysOn />,
  ]}>
    <Datagrid rowClick="show">
      <TextField source="id" label="ID" />
      <TextField source="name" />
      <TextField source="owner_id" label="Owner ID" />
      <EditButton />
    </Datagrid>
  </List>
);

const ServerActions = () => {
  const record = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete server "${record.name}"?`)) return;
    await fetch(`${API_URL}/api/servers/${record.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    notify('Server deleted');
    refresh();
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Button label="Delete Server" onClick={handleDelete} variant="contained" color="error" />
    </Box>
  );
};

export const serversShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" label="ID" />
      <TextField source="name" />
      <TextField source="owner_id" label="Owner ID" />
      <TextField source="description" />
      <ServerActions />
    </SimpleShowLayout>
  </Show>
);

export const serversEdit = () => (
  <Edit>
    <SimpleForm>
      <TextField source="id" label="ID" disabled />
      <TextInput source="name" />
      <TextInput source="owner_id" />
      <TextInput source="description" multiline />
    </SimpleForm>
  </Edit>
);