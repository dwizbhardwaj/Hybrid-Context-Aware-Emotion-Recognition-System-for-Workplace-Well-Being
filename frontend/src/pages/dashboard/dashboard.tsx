import { useState } from "react";
import { Layout } from "antd";
import { EmployeeList } from "./employeeList/EmployeeList";
import { ChatBox } from "./chatBox/ChatBox";
import EmotionTool from "../tools/EmotionTool";

interface Employee {
  id: string;
  first_name: string;
  last_name: string;
  company_id: string;
  role: string;
}

export function Dashboard() {
  const [activeUser, setActiveUser] = useState<Employee | null>(null);
  return (
    <Layout style={{ height: "97vh" }}>
      <EmployeeList selectedUser={activeUser} setSelectedUser={setActiveUser} />
      <Layout style={{ flex: 1 }}>
        <ChatBox recipient={activeUser} />
      </Layout>
      <div style={{ width: 360, borderLeft: '1px solid #f0f0f0', padding: 12 }}>
        <h4 style={{ marginTop: 0 }}>Emotion tools</h4>
        <EmotionTool />
      </div>
    </Layout>
  );
}
