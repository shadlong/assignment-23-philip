import { Typography } from 'antd';
import Link from 'next/link';

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <div>
      <Title level={2}>Welcome to the Next.js App</Title>
      <Paragraph>This is a simple app with students list.</Paragraph>
      <Paragraph>
        <Link href="/students">Go to Students</Link>
      </Paragraph>
      <Paragraph>
        <Link href="/about">Go to About</Link>
      </Paragraph>
    </div>
  );
}
