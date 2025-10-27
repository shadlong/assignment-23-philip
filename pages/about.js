import { Typography } from 'antd';

const { Title, Paragraph } = Typography;

export default function About() {
  return (
    <div>
      <Title level={2}>About Us</Title>
      <Paragraph>
        This is a Next.js application demonstrating static, server-side, and client-side data fetching with Ant Design components.
      </Paragraph>
    </div>
  );
}
