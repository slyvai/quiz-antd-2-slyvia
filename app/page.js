"use client";

import { Typography, Button, Divider, Space, Card } from "antd";

export default function Home() {
  return (
    <>
      <Card
        style={{
          width: 330,
          textAlign: "center",
          margin: "0 auto",
          marginTop: 40,
        }}
      >
        <Typography.Title>Emergency Contacts</Typography.Title>
        <Typography.Paragraph>
          Name : Asep <br />
          Number Phone : 082123343432
        </Typography.Paragraph>
        <Space>
          <Button type="primary">Call</Button>
          <Button danger>Delete</Button>
        </Space>
        <Divider />
        <Typography.Paragraph>
          Name : Budi <br />
          Number Phone : 082123343432
        </Typography.Paragraph>
        <Space>
          <Button type="primary">Call</Button>
          <Button danger>Delete</Button>
        </Space>
        <Divider />
        <Button ghost>Back</Button>
      </Card>
    </>
  );
}
