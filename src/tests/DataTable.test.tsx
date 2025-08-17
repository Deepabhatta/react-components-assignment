import { render, screen, fireEvent, within } from '@testing-library/react'
import { DataTable } from '../components/DataTable'
import React from 'react'

type Row = { id: number; name: string; age: number }

const rows: Row[] = [
  { id: 1, name: 'Beta', age: 30 },
  { id: 2, name: 'Alpha', age: 20 },
]

describe('DataTable', () => {
  it('renders rows', () => {
    render(
      <DataTable<Row>
        data={rows}
        columns={[
          { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
          { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
        ]}
      />
    )
    expect(screen.getByText('Beta')).toBeInTheDocument()
    expect(screen.getByText('Alpha')).toBeInTheDocument()
  })

  it('sorts by column when header clicked', () => {
    render(
      <DataTable<Row>
        data={rows}
        columns={[
          { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
          { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
        ]}
      />
    )
    const nameHeader = screen.getByRole('columnheader', { name: /Name/i })
    fireEvent.click(within(nameHeader).getByRole('button'))
    const firstCell = screen.getAllByRole('cell')[0]
    expect(firstCell).toHaveTextContent('Alpha') // asc
    fireEvent.click(within(nameHeader).getByRole('button'))
    const firstCellDesc = screen.getAllByRole('cell')[0]
    expect(firstCellDesc).toHaveTextContent('Beta') // desc
  })

  it('selects rows', () => {
    const onSelect = vi.fn()
    render(
      <DataTable<Row>
        data={rows}
        columns={[
          { key: 'name', title: 'Name', dataIndex: 'name' },
          { key: 'age', title: 'Age', dataIndex: 'age' },
        ]}
        selectable
        onRowSelect={onSelect}
      />
    )
    const rowCheckboxes = screen.getAllByRole('checkbox')
    fireEvent.click(rowCheckboxes[1]) // select first row
    expect(onSelect).toHaveBeenCalledWith([rows[0]])
  })
})