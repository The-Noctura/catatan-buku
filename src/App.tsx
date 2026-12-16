import { Button } from 'antd'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 80 },
  { field: 'name', headerName: 'Nama', width: 160 },
]
const rows = [{ id: 1, name: 'Tes' }]

export default function App() {
  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-bold text-blue-600 md:text-4xl">Smoke Test</h1>
      <Button type="primary">Ant Design OK</Button>
      <div style={{ height: 200 }}>
        <DataGrid rows={rows} columns={columns} />
      </div>
    </div>
  )
}
