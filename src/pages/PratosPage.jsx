import React, { useEffect, useState } from 'react';
import { Card, Form, Input, InputNumber, Select, Button, Table, Space, Popconfirm, Row, Col, message } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { pratosDAO } from '../dao/pratosDAO';

export default function PratosPage() {
  const [form] = Form.useForm();
  const [pratos, setPratos] = useState([]);
  const [editId, setEditId] = useState(null);

  const carregar = () => setPratos(pratosDAO.listar());
  useEffect(() => { carregar(); }, []);

  const onFinish = (values) => {
    if (editId) {
      pratosDAO.atualizar(editId, values);
      message.success('Prato atualizado!');
    } else {
      pratosDAO.salvar(values);
      message.success('Prato cadastrado!');
    }
    form.resetFields();
    setEditId(null);
    carregar();
  };

  const editar = (prato) => {
    setEditId(prato.id);
    form.setFieldsValue(prato);
  };

  const excluir = (id) => {
    pratosDAO.excluir(id);
    message.success('Prato excluído!');
    carregar();
  };

  const colunas = [
    { title: 'Nome', dataIndex: 'nome', key: 'nome' },
    { title: 'Categoria', dataIndex: 'categoria', key: 'categoria' },
    {
      title: 'Preço',
      dataIndex: 'preco',
      key: 'preco',
      render: (v) => `R$ ${Number(v || 0).toFixed(2)}`,
    },
    { title: 'Ingredientes', dataIndex: 'ingredientes', key: 'ingredientes' },
    {
      title: 'Ações',
      key: 'acoes',
      render: (_, r) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => editar(r)} />
          <Popconfirm title="Excluir prato?" onConfirm={() => excluir(r.id)}>
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Card title={editId ? 'Editar Prato' : 'Cadastrar Prato'}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col xs={24} sm={10}>
              <Form.Item label="Nome" name="nome" rules={[{ required: true }]}>
                <Input placeholder="Ex: Risoto de Camarão" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={6}>
              <Form.Item label="Preço (R$)" name="preco" rules={[{ required: true }]}>
                <InputNumber min={0} step={0.5} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item label="Categoria" name="categoria" rules={[{ required: true }]}>
                <Select
                  placeholder="Selecione"
                  options={[
                    { value: 'Entrada', label: 'Entrada' },
                    { value: 'Prato Principal', label: 'Prato Principal' },
                    { value: 'Sobremesa', label: 'Sobremesa' },
                    { value: 'Bebida', label: 'Bebida' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col xs={24}>
              <Form.Item label="Ingredientes" name="ingredientes" rules={[{ required: true }]}>
                <Input.TextArea rows={2} placeholder="Arroz arbóreo, camarão, parmesão..." />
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

      <Card title="Pratos Cadastrados">
        <Table rowKey="id" columns={colunas} dataSource={pratos} pagination={{ pageSize: 5 }} scroll={{ x: 'max-content' }} />
      </Card>
    </Space>
  );
}