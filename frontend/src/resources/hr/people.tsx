import { List, Datagrid, TextField, EmailField, Show, SimpleShowLayout, Edit, SimpleForm, TextInput, BooleanInput, Create, DeleteButton, EditButton, ArrayField, SingleFieldList, ChipField, required } from 'react-admin';

export const peopleList = () => (
  <List filters={[
    <TextInput key="name" source="name" label="Search by Name" alwaysOn />,
    <TextInput key="email" source="email" label="Search by Email" alwaysOn />,
  ]}>
    <Datagrid rowClick="show">
      <TextField source="id" label="ID" />
      <TextField source="name" />
      <EmailField source="email" />
      <TextField source="status" />
      <EditButton />
    </Datagrid>
  </List>
);

export const peopleShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" label="ID" />
      <TextField source="name" />
      <EmailField source="email" />
      <BooleanInput source="verified" label="Verified" disabled />
      <TextField source="status" />
      <ArrayField source="positions" label="Positions">
        <SingleFieldList>
          <ChipField source="title" />
        </SingleFieldList>
      </ArrayField>
      <ArrayField source="roles" label="Roles">
        <SingleFieldList>
          <ChipField source="name" />
        </SingleFieldList>
      </ArrayField>
      <TextField source="notes" />
    </SimpleShowLayout>
  </Show>
);

export const peopleEdit = () => (
  <Edit>
    <SimpleForm>
      <TextField source="id" label="ID" disabled />
      <TextInput source="name" />
      <TextInput source="email" />
      <TextInput source="status" />
      <TextInput source="notes" multiline />
    </SimpleForm>
  </Edit>
);

export const peopleCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" validate={required()} />
      <TextInput source="email" validate={required()} />
      <TextInput source="password" type="password" validate={required()} />
      <TextInput source="notes" multiline />
    </SimpleForm>
  </Create>
);