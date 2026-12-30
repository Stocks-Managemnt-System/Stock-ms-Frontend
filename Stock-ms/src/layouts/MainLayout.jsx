import React, { useState } from "react";
import {
    InboxOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from "@ant-design/icons";
import { Button, Layout, Menu, theme } from "antd";
import { Outlet, useLocation, useNavigate } from "react-router";
const { Header, Sider, Content } = Layout;

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const menuClass = [
    // headings
    "[&_.ant-menu-item-group-title]:pt-5",
    "[&_.ant-menu-item-group-title]:text-[11px]",
    "[&_.ant-menu-item-group-title]:font-bold",
    "[&_.ant-menu-item-group-title]:tracking-widest",
    // items
    "[&_.ant-menu-item]:rounded-[10px]",
    "[&_.ant-menu-item]:text-[15px]",
    // lime icon on the current page
    "[&_.ant-menu-item-selected_.anticon]:text-lime-200",
    // lime dot
    "[&_.ant-menu-item-selected]:after:content-['']",
    "[&_.ant-menu-item-selected]:after:top-1/2",
    "[&_.ant-menu-item-selected]:after:bottom-auto",
    "[&_.ant-menu-item-selected]:after:right-3",
    "[&_.ant-menu-item-selected]:after:size-1.5",
    "[&_.ant-menu-item-selected]:after:-translate-y-1/2",
    "[&_.ant-menu-item-selected]:after:transform-none",
    "[&_.ant-menu-item-selected]:after:rounded-full",
    "[&_.ant-menu-item-selected]:after:border-0",
    "[&_.ant-menu-item-selected]:after:bg-lime-200",
    "[&_.ant-menu-item-selected]:after:opacity-100",
  ].join(" ");

  return (
    <Layout>
      <Sider
        trigger={null}
        width={280}
        collapsible
        collapsed={collapsed}
        className="sticky top-0 h-screen overflow-auto"
      >
        
        <div className="items-center p-4"
                style={{backgroundColor: "skyblue"}}>
            {/* <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-200 text-xl text-emerald-950 mb-3">
                <InboxOutlined />
            </div> */}
            {!collapsed && (
                <span className="whitespace-nowrap text-2xl font-bold text-white">Store Management</span>
            )}
        </div>
        
        {/* <div className="demo-logo-vertical"/> */}
        <Menu
          //   theme="dark"
          mode="inline"
          className={`h-screen ${menuClass} ${collapsed ? "[&_.ant-menu-item-group-title]:hidden [&_.ant-menu-item-selected]:after:hidden" : ""}`}
          selectedKeys={[pathname]}
          style={{ backgroundColor: "skyblue" }}
          defaultSelectedKeys={["/"]}
          onClick={({ key }) => navigate(key)}
          items={[
            {
              type: "group",
              label: "WORKSPACE",
              children: [
                {
                  key: "/",
                  icon: <UserOutlined />,
                  label: "Dashboard",
                },
              ],
            },
            {
              type: "group",
              label: "INVENTORY",
              children: [
                {
                  key: "/products",
                  icon: <VideoCameraOutlined />,
                  label: "Products",
                },
                {
                  key: "/categories",
                  icon: <UploadOutlined />,
                  label: "Categories",
                },
                {
                  key: "/suppliers",
                  icon: <UploadOutlined />,
                  label: "Suppliers",
                },
              ],
            },
            {
              type: "group",
              label: "OPERATIONS",
              children: [
                {
                  key: "/stockIn",
                  icon: <UploadOutlined />,
                  label: "Stock in",
                },
                {
                  key: "/stockOut",
                  icon: <UploadOutlined />,
                  label: "Stock out",
                },
              ],
            },
            {
              type: "group",
              label: "ADMINISTRATION",
              children: [
                {
                  key: "/reports",
                  icon: <UploadOutlined />,
                  label: "Reports",
                },
                {
                  key: "/users",
                  icon: <UserOutlined />,
                  label: "Users",
                },
              ],
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            padding: 0,
            background: colorBgContainer,
            backgroundColor: "white",
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />
        </Header>
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};
export default MainLayout;
