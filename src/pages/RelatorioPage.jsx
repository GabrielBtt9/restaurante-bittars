import React, { useEffect, useState } from 'react';
import { Card, Table, Tag } from 'antd';
import dayjs from 'dayjs';

import { clientesDAO } from '../dao/clientesDAO';
import { pedidosDAO } from '../dao/pedidosDAO';
import { pratosDAO } from '../dao/pratosDAO';

export default function RelatorioPage() {
  const [linhas, setLinhas] = useState([]);

  useEffect(() => {
    const clientes = clientesDAO.listar();
    const pedidos = pedidosDAO.listar();
    const pratos = pratosDAO.listar();

    const relatorio = clientes.map((cliente) => {
      const pedidosCliente = pedidos.filter((p) => p.clienteId === cliente.id);
      const totalGasto = pedidosCliente.reduce(
        (soma, p) => soma + Number(p.valorTotal || 0),
        0
      );

      return {
        id: cliente.id,
        nome: cliente.nome,
        telefone: cliente.telefone,
        quantidadePedidos: pedidosCliente.length,
        totalGasto,
        pedidos: pedidosCliente.map((p) => ({
          ...p,
          resumoItens: (p.itens || [])
            .map((i) => {
              const prato = pratos.find((pr) => pr.id === i.pratoId);
              return `${i.quantidade}x ${prato ? prato.nome : 'Prato'}`;
            })
            .join(', '),
        })),
      };
    });

    setLinhas(relatorio);
  }, []);

  const colunas = [
    { title: 'Cliente', dataIndex: 'nome', key: 'nome' },
    { title: 'Telefone', dataIndex: 'telefone', key: 'telefone' },
    {
      title: 'Qtd. Pedidos',
      dataIndex: 'quantidadePedidos',
      key: 'quantidadePedidos',
      render: (v) => <Tag color="blue">{v}</Tag>,
    },
    {
      title: 'Total Gasto',
      dataIndex: 'totalGasto',
      key: 'totalGasto',
      render: (v) => <strong>R$ {Number(v).toFixed(2)}</strong>,
    },
  ];

  return (
    <Card title="Relatório: Pedidos por Cliente">
      <Table
        rowKey="id"
        columns={colunas}
        dataSource={linhas}
        pagination={{ pageSize: 10 }}
        expandable={{
          expandedRowRender: (record) => (
            <Table
              rowKey="id"
              size="small"
              pagination={false}
              dataSource={record.pedidos}
              columns={[
                {
                  title: 'Data',
                  dataIndex: 'data',
                  render: (d) => (d ? dayjs(d).format('DD/MM/YYYY') : '-'),
                },
                { title: 'Itens', dataIndex: 'resumoItens' },
                {
                  title: 'Total',
                  dataIndex: 'valorTotal',
                  render: (v) => `R$ ${Number(v || 0).toFixed(2)}`,
                },
              ]}
            />
          ),
          rowExpandable: (record) => record.pedidos.length > 0,
        }}
      />
    </Card>
  );
}