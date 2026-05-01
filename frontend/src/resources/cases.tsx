import { List, Datagrid, TextField, Show, SimpleShowLayout, Edit, SimpleForm, TextInput, Create, EditButton, SelectInput } from 'react-admin';

export const casesList = () => (
  <List filters={[
    <TextInput key="id" source="id" label="Search by ID" alwaysOn />,
    <TextInput key="title" source="title" label="Search by Title" alwaysOn />,
    <TextInput key="author" source="author" label="Search by Author" alwaysOn />,
    <SelectInput key="status" source="status" label="Status" choices={[
      { id: 'Open', name: 'Open' },
      { id: 'Closed', name: 'Closed' },
    ]} />,
<SelectInput key="category" source="category" label="Category" choices={[
      { id: 'User', name: 'User' },
      { id: 'Bot', name: 'Bot' },
      { id: 'Server', name: 'Server' },
      { id: 'Message', name: 'Message' },
    ]} />
  ]}>
    <Datagrid rowClick="show">
      <TextField source="id" label="ID" />
      <TextField source="title" />
      <TextField source="author" />
      <TextField source="status" />
      <TextField source="category" label="Category" />
      <EditButton />
    </Datagrid>
  </List>
);

export const casesShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" label="ID" />
      <TextField source="title" />
      <TextField source="author" />
      <TextField source="status" />
      <TextField source="category" label="Category" />
      <TextField source="notes" label="Notes" />
    </SimpleShowLayout>
  </Show>
);

export const casesEdit = () => (
  <Edit>
    <SimpleForm>
      <TextField source="id" label="ID" disabled />
      <TextInput source="title" />
      <TextInput source="author" />
      <SelectInput source="status" choices={[
        { id: 'Open', name: 'Open' },
        { id: 'Closed', name: 'Closed' },
      ]} />
      <SelectInput source="category" choices={[
        { id: 'User', name: 'User' },
        { id: 'Bot', name: 'Bot' },
        { id: 'Server', name: 'Server' },
        { id: 'Message', name: 'Message' },
      ]} />
      <TextInput source="notes" multiline />
    </SimpleForm>
  </Edit>
);

export const casesCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="title" />
      <TextInput source="author" />
      <SelectInput source="status" label="Status" choices={[
        { id: 'Open', name: 'Open' },
        { id: 'Closed', name: 'Closed' },
      ]} defaultValue="Open" />
      <SelectInput source="category" label="Category" choices={[
        { id: 'User', name: 'User' },
        { id: 'Bot', name: 'Bot' },
        { id: 'Server', name: 'Server' },
        { id: 'Message', name: 'Message' },
      ]} />
      <TextInput source="notes" multiline />
    </SimpleForm>
  </Create>
);