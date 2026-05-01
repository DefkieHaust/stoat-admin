import { List, Datagrid, TextField, Create, SimpleForm, TextInput } from 'react-admin';

export const positionsList = () => (
  <List filters={[
    <TextInput key="title" source="title" label="Search by Title" alwaysOn />,
  ]}>
    <Datagrid>
      <TextField source="id" label="ID" />
      <TextField source="title" />
      <TextField source="color" />
    </Datagrid>
  </List>
);

export const positionsCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="title" />
      <TextInput source="color" />
    </SimpleForm>
  </Create>
);