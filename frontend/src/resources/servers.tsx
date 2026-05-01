import { List, Datagrid, TextField, Show, SimpleShowLayout, TextInput } from 'react-admin';

export const serversList = () => (
  <List filters={[
    <TextInput key="id" source="id" label="Search by ID" alwaysOn />,
    <TextInput key="name" source="name" label="Search by Name" alwaysOn />,
    <TextInput key="owner" source="owner" label="Search by Owner ID" alwaysOn />,
  ]}>
    <Datagrid rowClick="show">
      <TextField source="id" label="ID" />
      <TextField source="name" />
      <TextField source="owner" label="Owner ID" />
    </Datagrid>
  </List>
);

export const serversShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" label="ID" />
      <TextField source="name" />
      <TextField source="owner" label="Owner ID" />
      <TextField source="description" />
    </SimpleShowLayout>
  </Show>
);