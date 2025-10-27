import { Descriptions, List, Typography } from 'antd';

const { Title } = Typography;

export default function StudentDetail({ student, posts }) {
  return (
    <div>
      <Title level={2}>Student Details</Title>
      <Descriptions title="User Info" bordered>
        <Descriptions.Item label="Name">{student.name}</Descriptions.Item>
        <Descriptions.Item label="Email">{student.email}</Descriptions.Item>
        <Descriptions.Item label="Phone">{student.phone}</Descriptions.Item>
        <Descriptions.Item label="Website">{student.website}</Descriptions.Item>
        <Descriptions.Item label="Company">{student.company.name}</Descriptions.Item>
        <Descriptions.Item label="Address">
          {student.address.street}, {student.address.city}, {student.address.zipcode}
        </Descriptions.Item>
      </Descriptions>

      <Title level={3} style={{ marginTop: 20 }}>Posts</Title>
      <List
        itemLayout="horizontal"
        dataSource={posts}
        renderItem={(post) => (
          <List.Item>
            <List.Item.Meta
              title={post.title}
              description={post.body}
            />
          </List.Item>
        )}
      />
    </div>
  );
}

export async function getServerSideProps({ params }) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`);
  const student = await res.json();

  const postsRes = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${params.id}`);
  let posts = await postsRes.json();
  posts = posts.slice(0, 2);

  posts[0].body = "-------------,-------,----.";
  posts[1].body = "---------,-----.";

  return {
    props: {
      student,
      posts,
    },
  };
}
