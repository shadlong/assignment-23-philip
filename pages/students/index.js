import { Table, Button } from 'antd';
import Link from 'next/link';

export default function Students({ students }) {
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'City',
      dataIndex: ['address', 'city'],
      key: 'city',
    },
    {
      title: 'Details',
      key: 'details',
      render: (text, record) => (
        <Link href={`/students/${record.id}`}>
          <Button type="primary">Details</Button>
        </Link>
      ),
    },
  ];

  return (
    <div>
      <h2>Students List</h2>
      <Table dataSource={students} columns={columns} rowKey="id" />
    </div>
  );
}

export async function getStaticProps() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const students = await res.json();

  return {
    props: {
      students,
    },
  };
}
