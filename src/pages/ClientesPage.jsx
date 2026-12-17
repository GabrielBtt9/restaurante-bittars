import React, { useEffect, useState } from 'react';
import { Card, Form, Input, Button, Table, Space, Popconfirm, Row, Col, message } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { clientesDAO } from '../dao/clientesDAO';

export default function ClientesPage() {
  const [form] = Form.useForm();
  const [clientes, setClientes] = useState([]);
  const [editId, setEditId] = useState(null);

  const carregar = () => setClientes(clientesDAO.listar());
  useEffect(() => { carregar(); }, []);

  const onFinish = (values) => {
    if (editId) {
      clientesDAO.atualizar(editId, values);
      message.success('Cliente atualizado!');
    } else {
      clientesDAO.salvar(values);
      message.success('Cliente cadastrado!');
    }
    form.resetFields();
    setEditId(null);
    carregar();
  };

  const editar = (cliente) => {
    setEditId(cliente.id);
    form.setFieldsValue(cliente);
  };

  const excluir = (id) => {
    clientesDAO.excluir(id);
    message.success('Cliente excluído!');
    carregar();
  };

  const colunas = [
    { title: 'Nome', dataIndex: 'nome', key: 'nome' },
    { title: 'Telefone', dataIndex: 'telefone', key: 'telefone' },
    { title: 'Endereço', dataIndex: 'endereco', key: 'endereco' },
    {
      title: 'Ações',
      key: 'acoes',
      render: (_, r) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => editar(r)} />
          <Popconfirm title="Excluir cliente?" onConfirm={() => excluir(r.id)}>
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Card title={editId ? 'Editar Cliente' : 'Cadastrar Cliente'}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item label="Nome" name="nome" rules={[{ required: true }]}>
                <Input placeholder="Nome completo" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item label="Telefone" name="telefone" rules={[{ required: true }]}>
                <Input placeholder="(61) 99999-9999" />
              </Form.Item>
            </Col>
            <Col xs={24}>
              <Form.Item label="Endereço" name="endereco" rules={[{ required: true }]}>
                <Input placeholder="Rua, número, bairro, cidade" />
              </Form.Item>
            </Col>
          </Row>
          <Space>
            <Button type="primary" htmlType="submit">
              {editId ? 'Salvar Alterações' : 'Cadastrar'}
            </Button>
            {editId && (
              <Button onClick={() => { setEditId(null); form.resetFields(); }}>
                Cancelar
              </Button>
            )}
          </Space>
        </Form>
      </Card>

      <Card title="Clientes Cadastrados">
        <Table rowKey="id" columns={colunas} dataSource={clientes} pagination={{ pageSize: 5 }} scroll={{ x: 'max-content' }} />
      </Card>
    </Space>
  );
}