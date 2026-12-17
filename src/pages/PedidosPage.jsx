import React, { useEffect, useState } from 'react';
import {
  Card, Form, Select, DatePicker, InputNumber, Button,
  Table, Space, Popconfirm, Row, Col, message,
} from 'antd';
import { PlusOutlined, MinusCircleOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

import { pedidosDAO } from '../dao/pedidosDAO';
import { clientesDAO } from '../dao/clientesDAO';
import { pratosDAO } from '../dao/pratosDAO';

export default function PedidosPage() {
  const [form] = Form.useForm();
  const [pedidos, setPedidos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [pratos, setPratos] = useState([]);
  const [editId, setEditId] = useState(null);

  const carregar = () => {
    setPedidos(pedidosDAO.listar());
    setClientes(clientesDAO.listar());
    setPratos(pratosDAO.listar());
  };

  useEffect(() => { carregar(); }, []);

  const calcularTotal = (itens = []) => {
    return itens.reduce((soma, item) => {
      const prato = pratos.find((p) => p.id === item?.pratoId);
      const qtd = Number(item?.quantidade || 0);
      return soma + (prato ? Number(prato.preco) * qtd : 0);
    }, 0);
  };

  const onFinish = (values) => {
    const itens = (values.itens || []).filter((i) => i?.pratoId && i?.quantidade > 0);
    const valorTotal = calcularTotal(itens);

    const payload = {
      clienteId: values.clienteId,
      data: values.data ? values.data.format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
      itens,
      valorTotal,
    };

    if (editId) {
      pedidosDAO.atualizar(editId, payload);
      message.success('Pedido atualizado!');
    } else {
      pedidosDAO.salvar(payload);
      message.success('Pedido cadastrado!');
    }

    form.resetFields();
    setEditId(null);
    carregar();
  };

  const editar = (pedido) => {
    setEditId(pedido.id);
    form.setFieldsValue({
      clienteId: pedido.clienteId,
      data: pedido.data ? dayjs(pedido.data) : dayjs(),
      itens: pedido.itens || [],
    });
  };

  const excluir = (id) => {
    pedidosDAO.excluir(id);
    message.success('Pedido excluído!');
    carregar();
  };

  const nomeCliente = (id) => clientes.find((c) => c.id === id)?.nome || 'Cliente removido';
  const nomePrato = (id) => pratos.find((p) => p.id === id)?.nome || 'Prato removido';

  const colunas = [
    { title: 'Cliente', dataIndex: 'clienteId', key: 'cliente', render: (id) => nomeCliente(id) },
    {
      title: 'Data',
      dataIndex: 'data',
      key: 'data',
      render: (d) => (d ? dayjs(d).format('DD/MM/YYYY') : '-'),
    },
    {
      title: 'Itens',
      dataIndex: 'itens',
      key: 'itens',
      render: (itens = []) =>
        itens.map((i) => `${i.quantidade}x ${nomePrato(i.pratoId)}`).join(', '),
    },
    {
      title: 'Valor Total',
      dataIndex: 'valorTotal',
      key: 'valorTotal',
      render: (v) => `R$ ${Number(v || 0).toFixed(2)}`,
    },
    {
      title: 'Ações',
      key: 'acoes',
      render: (_, r) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => editar(r)} />
          <Popconfirm title="Excluir pedido?" onConfirm={() => excluir(r.id)}>
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Card title={editId ? 'Editar Pedido' : 'Novo Pedido'}>
        <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ data: dayjs(), itens: [{ quantidade: 1 }] }}>
          <Row gutter={16}>
            <Col xs={24} sm={14}>
              <Form.Item label="Cliente" name="clienteId" rules={[{ required: true, message: 'Selecione um cliente' }]}>
                <Select
                  placeholder="Selecione o cliente"
                  options={clientes.map((c) => ({ value: c.id, label: c.nome }))}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={10}>
              <Form.Item label="Data" name="data" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
          </Row>

          <Form.List name="itens">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Row key={key} gutter={16} align="middle">
                    <Col xs={14} sm={14}>
                      <Form.Item
                        {...restField}
                        name={[name, 'pratoId']}
                        rules={[{ required: true, message: 'Selecione o prato' }]}
                      >
                        <Select
                          placeholder="Prato"
                          options={pratos.map((p) => ({
                            value: p.id,
                            label: `${p.nome} (R$ ${Number(p.preco).toFixed(2)})`,
                          }))}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={6} sm={6}>
                      <Form.Item
                        {...restField}
                        name={[name, 'quantidade']}
                        rules={[{ required: true, message: 'Qtd' }]}
                      >
                        <InputNumber min={1} style={{ width: '100%' }} placeholder="Qtd" />
                      </Form.Item>
                    </Col>
                    <Col xs={4} sm={4} style={{ marginBottom: 24 }}>
                      <Button type="text" danger icon={<MinusCircleOutlined />} onClick={() => remove(name)} />
                    </Col>
                  </Row>
                ))}
                <Form.Item>
                  <Button type="dashed" onClick={() => add({ quantidade: 1 })} block icon={<PlusOutlined />}>
                    Adicionar Item
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>

          <Space>
            <Button type="primary" htmlType="submit">
              {editId ? 'Salvar Alterações' : 'Registrar Pedido'}
            </Button>
            {editId && (
              <Button onClick={() => { setEditId(null); form.resetFields(); }}>
                Cancelar
              </Button>
            )}
          </Space>
        </Form>
      </Card>

      <Card title="Pedidos Registrados">
        <Table rowKey="id" columns={colunas} dataSource={pedidos} pagination={{ pageSize: 5 }} scroll={{ x: 'max-content' }} />
      </Card>
    </Space>
  );
}