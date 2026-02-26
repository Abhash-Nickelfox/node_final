interface TableData {
  id: number;
  name: string;
}

interface TableProps {
  data: TableData[];
  columns: string[];
  onClick: (id: number) => void;
}

export { TableData, TableProps };
