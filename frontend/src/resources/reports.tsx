import { List, Datagrid, TextField, Show, SimpleShowLayout, Edit, SimpleForm, TextInput, SelectInput } from 'react-admin';

export const reportsList = () => (
  <List filters={[
    <TextInput key="id" source="id" label="Search by ID" alwaysOn />,
    <TextInput key="author_id" source="author_id" label="Search by Author ID" alwaysOn />,
    <TextInput key="content_id" source="content_id" label="Search by Content ID" alwaysOn />,
    <TextInput key="report_reason" source="report_reason" label="Search by Report Reason" alwaysOn />,
    <SelectInput key="type" source="type" label="Type" choices={[
      { id: 'Message', name: 'Message' },
      { id: 'User', name: 'User' },
      { id: 'Server', name: 'Server' },
      { id: 'Bot', name: 'Bot' },
    ]} />,
  ]}>
    <Datagrid rowClick="show">
      <TextField source="id" label="ID" />
      <TextField source="author_id" label="Author ID" />
      <TextField source="content.type" label="Type" />
      <TextField source="content.id" label="Content ID" />
      <TextField source="content.report_reason" label="Report Reason" />
    </Datagrid>
  </List>
);

export const reportsShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" label="ID" />
      <TextField source="author_id" label="Author ID" />
      <TextField source="content.type" label="Type" />
      <TextField source="content.id" label="Content ID" />
      <TextField source="content.report_reason" label="Report Reason" />
      <TextField source="additional_context" label="Additional Context" />
      <TextField source="status" />
      <TextField source="notes" label="Notes" />
    </SimpleShowLayout>
  </Show>
);

export const reportsEdit = () => (
  <Edit>
    <SimpleForm>
      <TextField source="id" label="ID" disabled />
      <TextField source="author_id" label="Author ID" disabled />
      <TextField source="content.type" label="Type" disabled />
      <TextField source="content.id" label="Content ID" disabled />
      <TextField source="content.report_reason" label="Report Reason" disabled />
      <TextInput source="additional_context" multiline />
      <SelectInput source="status" choices={[
        { id: 'Created', name: 'Created' },
        { id: 'Rejected', name: 'Rejected' },
        { id: 'Resolved', name: 'Resolved' },
      ]} />
      <TextInput source="notes" multiline />
    </SimpleForm>
  </Edit>
);