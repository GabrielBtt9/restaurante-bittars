import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import {
  CoffeeOutlined,
  UserOutlined,
  FileTextOutlined,
  BarChartOutlined,
} from '@ant-design/icons';

import PratosPage from './pages/PratosPage';
import ClientesPage from './pages/ClientesPage';
import PedidosPage from './pages/PedidosPage';
import RelatorioPage from './pages/RelatorioPage';

const { Header, Content, Footer } = Layout;

function AppLayout() {
  const location = useLocation();
  const items = [
    { key: '/pratos', icon: <CoffeeOutlined />, label: <Link to="/pratos">Pratos</Link> },
    { key: '/clientes', icon: <UserOutlined />, label: <Link to="/clientes">Clientes</Link> },
    { key: '/pedidos', icon: <FileTextOutlined />, label: <Link to="/pedidos">Pedidos</Link> },
    { key: '/relatorio', icon: <BarChartOutlined />, label: <Link to="/relatorio">Relatório</Link> },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: '#fff', fontWeight: 700, fontSize: 18 }}>
          Restaurante &amp; Pedidos
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={items}
          style={{ minWidth: 380, justifyContent: 'flex-end' }}
        />
      </Header>

      <Content style={{ padding: '24px 48px', maxWidth: 1100, width: '100%', margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/pratos" replace />} />
          <Route path="/pratos" element={<PratosPage />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/pedidos" element={<PedidosPage />} />
          <Route path="/relatorio" element={<RelatorioPage />} />
        </Routes>
      </Content>

      <Footer style={{ textAlign: 'center' }}>
        Sistema de Restaurante e Pedidos
      </Footer>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}