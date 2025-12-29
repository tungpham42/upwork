import React, { useState } from "react";
import {
  Layout,
  Menu,
  Typography,
  Button,
  Steps,
  Card,
  Row,
  Col,
  Statistic,
  Divider,
  FloatButton,
  theme,
  ConfigProvider,
} from "antd";
import {
  RocketOutlined,
  ReadOutlined,
  TrophyOutlined,
  GithubOutlined,
  LinkedinOutlined,
  BulbOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer } = Layout;
const { Title, Paragraph } = Typography;

// --- Data & Content ---

const stepsData = [
  {
    title: "Profile Optimization",
    description:
      "Complete your profile 100%. Use a professional photo and write a client-focused bio.",
    icon: <UserCheckIcon />,
  },
  {
    title: "Portfolio Building",
    description:
      'Upload 3-5 high-quality samples. No experience? Create "mock" projects to show your skills.',
    icon: <ReadOutlined />,
  },
  {
    title: "Proposal Strategy",
    description:
      "Don't copy-paste! Write custom cover letters addressing the client's specific problem.",
    icon: <RocketOutlined />,
  },
  {
    title: "First Job & Feedback",
    description:
      "Overdeliver on your first contract to get a 5-star rating. This is your currency.",
    icon: <TrophyOutlined />,
  },
];

const tipsData = [
  {
    title: 'The "Connects" Economy',
    content:
      "Don't waste connects on jobs posted 3+ days ago or with 50+ proposals. Focus on fresh postings.",
    type: "warning",
  },
  {
    title: "The First 2 Lines",
    content:
      'Clients only see the first two lines of your proposal on mobile. Make your "hook" count immediately.',
    type: "success",
  },
  {
    title: 'Avoid "I" Statements',
    content:
      'Instead of saying "I am good at...", say "This project will benefit from..." Focus on their value.',
    type: "info",
  },
];

// --- Sub-Components ---

function UserCheckIcon() {
  return (
    <span role="img" aria-label="user-check" className="anticon">
      <svg
        viewBox="64 64 896 896"
        focusable="false"
        data-icon="user"
        width="1em"
        height="1em"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M858.5 763.6a374 374 0 00-80.6-119.5 375.63 375.63 0 00-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1-.4.2-.8.3-1.2.5-44.8 18.9-85 46-119.5 80.6a375.63 375.63 0 00-80.6 119.5A371.7 371.7 0 00136 901.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8 2-77.2 33-149.5 87.8-204.3 56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.3 3.6 7.8 8 7.8h60a8 8 0 008-8.2c-1-47.8-10.9-94.3-29.5-138.2zM512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362c0-45.9 17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362c0 45.9-17.9 89.1-50.4 121.6S557.9 534 512 534z"></path>
      </svg>
    </span>
  );
}

const HeroSection: React.FC = () => {
  const { token } = theme.useToken();
  return (
    <div
      style={{
        textAlign: "center",
        padding: "100px 20px",
        background: token.colorPrimaryBg,
        borderRadius: "0 0 50% 50% / 20px",
      }}
    >
      <Title level={1} style={{ marginBottom: 8 }}>
        Freelance Launchpad
      </Title>
      <Title level={3} type="secondary" style={{ marginTop: 0 }}>
        The definitive guide for beginners to succeed on Upwork.
      </Title>
      <Paragraph style={{ maxWidth: 600, margin: "20px auto", fontSize: 16 }}>
        Stop sending proposals into the void. Learn the system, optimize your
        profile, and land your first client within 14 days.
      </Paragraph>
      <Button
        type="primary"
        size="large"
        icon={<RocketOutlined />}
        style={{ marginTop: 20 }}
      >
        Start Learning
      </Button>
    </div>
  );
};

const RoadmapSection: React.FC = () => {
  return (
    <div style={{ padding: "60px 20px", maxWidth: 1000, margin: "0 auto" }}>
      <Divider>
        <Title level={2}>Your Roadmap</Title>
      </Divider>
      <Steps
        orientation="vertical"
        current={1} // Visual indicator that user is "in progress"
        items={stepsData.map((step) => ({
          title: (
            <Title level={4} style={{ margin: 0 }}>
              {step.title}
            </Title>
          ),
          description: (
            <Paragraph type="secondary">{step.description}</Paragraph>
          ),
          icon: step.icon,
        }))}
      />
    </div>
  );
};

const TipsGrid: React.FC = () => {
  return (
    <div style={{ padding: "40px 20px", background: "#f5f5f5" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Divider>
          <Title level={2}>Pro Tips</Title>
        </Divider>
        <Row gutter={[16, 16]}>
          {tipsData.map((tip, index) => (
            <Col xs={24} md={8} key={index}>
              <Card
                title={
                  <>
                    <BulbOutlined /> {tip.title}
                  </>
                }
                bordered={false}
                hoverable
                style={{ height: "100%" }}
                headStyle={{
                  color: tip.type === "warning" ? "#faad14" : "#52c41a",
                }}
              >
                {tip.content}
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

// --- Main Application ---

const App: React.FC = () => {
  const [current, setCurrent] = useState("home");

  const items = [
    { label: "Home", key: "home", icon: <RocketOutlined /> },
    { label: "Guide", key: "guide", icon: <ReadOutlined /> },
    { label: "Community", key: "community", icon: <UserCheckIcon /> },
  ];

  const onClick = (e: any) => {
    setCurrent(e.key);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#13c2c2", // Teal color similar to Upwork's green
          borderRadius: 8,
        },
      }}
    >
      <Layout style={{ minHeight: "100vh", background: "#fff" }}>
        <Header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 1,
            width: "100%",
            display: "flex",
            alignItems: "center",
            background: "#fff",
            boxShadow: "0 2px 8px #f0f1f2",
          }}
        >
          <div
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              marginRight: "40px",
              color: "#13c2c2",
            }}
          >
            UpworkGuide
          </div>
          <Menu
            onClick={onClick}
            selectedKeys={[current]}
            mode="horizontal"
            items={items}
            style={{ flex: 1, borderBottom: "none" }}
          />
        </Header>

        <Content>
          <HeroSection />
          <RoadmapSection />
          <TipsGrid />

          <div style={{ padding: "60px 20px", textAlign: "center" }}>
            <Title level={3}>Ready to start?</Title>
            <Row justify="center" gutter={32}>
              <Col>
                <Statistic
                  title="Active Freelancers"
                  value={12034}
                  prefix={<UserCheckIcon />}
                />
              </Col>
              <Col>
                <Statistic
                  title="Success Stories"
                  value={890}
                  prefix={<TrophyOutlined />}
                />
              </Col>
            </Row>
          </div>
        </Content>

        <Footer
          style={{ textAlign: "center", background: "#001529", color: "#fff" }}
        >
          Upwork Beginner's Guide ©{new Date().getFullYear()} Created with React
          & Ant Design
          <br />
          <div style={{ marginTop: 10, fontSize: 24 }}>
            <GithubOutlined style={{ margin: "0 10px" }} />
            <LinkedinOutlined style={{ margin: "0 10px" }} />
          </div>
        </Footer>

        <FloatButton.BackTop />
      </Layout>
    </ConfigProvider>
  );
};

export default App;
