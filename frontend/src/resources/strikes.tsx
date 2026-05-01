import { List, Datagrid, TextField, NumberField, Edit, SimpleForm, TextInput, SelectInput, Create, useNotify } from 'react-admin';
import { getToken } from '../authProvider';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const strikesList = () => (
  <List filters={[
    <TextInput key="user_id" source="user_id" label="Search by User ID" alwaysOn />,
    <TextInput key="case_id" source="case_id" label="Search by Case ID" alwaysOn />,
    <SelectInput key="type" source="type" label="Type" choices={[
      { id: 'strike', name: 'Strike' },
      { id: 'suspension', name: 'Suspension' },
      { id: 'ban', name: 'Ban' },
    ]} />,
  ]}>
    <Datagrid rowClick="edit">
      <TextField source="id" label="ID" />
      <TextField source="user_id" label="User ID" />
      <TextField source="case_id" label="Case ID" />
      <TextField source="type" />
      <TextField source="reason" />
      <NumberField source="severity" />
    </Datagrid>
  </List>
);

export const strikesEdit = () => (
  <Edit>
    <SimpleForm>
      <TextField source="id" label="ID" disabled />
      <TextInput source="user_id" />
      <TextInput source="case_id" />
      <SelectInput source="type" choices={[
        { id: 'strike', name: 'Strike' },
        { id: 'suspension', name: 'Suspension' },
        { id: 'ban', name: 'Ban' },
      ]} />
      <TextInput source="reason" multiline />
      <TextInput source="severity" />
    </SimpleForm>
  </Edit>
);

export const strikesCreate = () => {
  const notify = useNotify();
  return (
    <Create>
      <SimpleForm onSubmit={(data: any) => {
        if (!data.user_id) {
          notify('User ID is required', { type: 'error' });
          return Promise.reject();
        }
        fetch(`${API_URL}/api/users/${data.user_id}/strikes`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
          body: JSON.stringify({
            reason: data.reason,
            type: data.type,
            case_id: data.case_id,
          }),
        }).then(() => {
          notify('Strike created');
        }).catch((err: any) => {
          notify(err.message, { type: 'error' });
        });
        return Promise.resolve();
      }}>
        <TextInput source="user_id" label="User ID" />
        <SelectInput source="type" label="Type" choices={[
          { id: 'strike', name: 'Strike' },
          { id: 'suspension', name: 'Suspension' },
          { id: 'ban', name: 'Ban' },
        ]} defaultValue="strike" />
        <TextInput source="reason" multiline />
        <TextInput source="case_id" label="Case ID" />
      </SimpleForm>
    </Create>
  );
};