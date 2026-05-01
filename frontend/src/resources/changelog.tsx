import { List, Datagrid, TextField, Create, SimpleForm, TextInput, SelectInput } from 'react-admin';

export const changelogList = () => (
  <List filters={[
    <SelectInput key="type" source="type" label="Type" choices={[
      { id: 'create', name: 'Create' },
      { id: 'update', name: 'Update' },
      { id: 'delete', name: 'Delete' },
    ]} />,
    <SelectInput key="objectType" source="objectType" label="Object Type" choices={[
      { id: 'Server', name: 'Server' },
      { id: 'Bot', name: 'Bot' },
      { id: 'User', name: 'User' },
      { id: 'Case', name: 'Case' },
    ]} />,
  ]}>
    <Datagrid>
      <TextField source="id" label="ID" />
      <TextField source="type" />
      <TextField source="objectType" label="Object Type" />
      <TextField source="objectId" label="Object ID" />
      <TextField source="author" label="Author" />
      <TextField source="timestamp" label="Timestamp" />
    </Datagrid>
  </List>
);

export const changelogCreate = () => (
  <Create>
    <SimpleForm>
      <SelectInput source="type" label="Type" choices={[
        { id: 'create', name: 'Create' },
        { id: 'update', name: 'Update' },
        { id: 'delete', name: 'Delete' },
      ]} />
      <SelectInput source="objectType" label="Object Type" choices={[
        { id: 'Server', name: 'Server' },
        { id: 'Bot', name: 'Bot' },
        { id: 'User', name: 'User' },
        { id: 'Case', name: 'Case' },
      ]} />
      <TextInput source="objectId" label="Object ID" />
    </SimpleForm>
  </Create>
);