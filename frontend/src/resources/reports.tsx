import { List, Datagrid, TextField, Show, SimpleShowLayout, Edit, SimpleForm, TextInput, EditButton, DeleteButton } from 'react-admin';

export const reportsList = () => (
  <List filters={[
    <TextInput key="author_id" source="author_id" label="Search by Author ID" alwaysOn />,
  ]}>
    <Datagrid rowClick="show">
      <TextField source="id" label="ID" />
      <TextField source="author_id" label="Author ID" />
      <TextField source="status" />
      <TextField source="created_at" label="Created" />
      <EditButton />
    </Datagrid>
  </List>
);

export const reportsShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" label="ID" />
      <TextField source="author_id" label="Author ID" />
      <TextField source="content" label="Content" />
      <TextField source="additional_context" label="Additional Context" />
      <TextField source="status" />
      <TextField source="created_at" label="Created" />
    </SimpleShowLayout>
  </Show>
);

export const reportsEdit = () => (
  <Edit>
    <SimpleForm>
      <TextField source="id" label="ID" disabled />
      <TextInput source="author_id" />
      <TextInput source="status" />
      <TextInput source="content" multiline />
      <TextInput source="additional_context" multiline />
    </SimpleForm>
  </Edit>
);