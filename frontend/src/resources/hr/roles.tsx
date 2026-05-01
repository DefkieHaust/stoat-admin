import { List, Datagrid, TextField, ArrayField, SingleFieldList, ChipField } from 'react-admin';

export const rolesList = () => (
  <List>
    <Datagrid>
      <TextField source="id" label="ID" />
      <TextField source="name" />
      <ArrayField source="permissions">
        <SingleFieldList>
          <ChipField source="" />
        </SingleFieldList>
      </ArrayField>
    </Datagrid>
  </List>
);