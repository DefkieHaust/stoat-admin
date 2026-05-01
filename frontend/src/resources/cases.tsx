import { List, Datagrid, TextField, Show, SimpleShowLayout, Edit, SimpleForm, TextInput, Create, DeleteButton, EditButton } from 'react-admin';

export const casesList = () => (
  <List filters={[
    <TextInput key="author" source="author" label="Filter by Author" alwaysOn />,
  ]}>
    <Datagrid rowClick="show">
      <TextField source="id" label="ID" />
      <TextField source="title" />
      <TextField source="author" />
      <TextField source="status" />
      <TextField source="created_at" label="Created" />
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
      <TextField source="created_at" label="Created" />
      <TextField source="updated_at" label="Updated" />
    </SimpleShowLayout>
  </Show>
);

export const casesEdit = () => (
  <Edit>
    <SimpleForm>
      <TextField source="id" label="ID" disabled />
      <TextInput source="title" />
      <TextInput source="author" />
      <TextInput source="status" />
      <TextInput source="category" />
      <TextInput source="notes" multiline />
    </SimpleForm>
  </Edit>
);

export const casesCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="title" />
      <TextInput source="author" />
      <TextInput source="status" defaultValue="open" />
      <TextInput source="category" />
      <TextInput source="notes" multiline />
    </SimpleForm>
  </Create>
);