import { useEffect, useState } from 'react'
import { Badge } from '../components/ui/badge'
import { Card, CardContent } from '../components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import axios from 'axios'

type Transaction = { id: string; amount: number; remarks: string; date: string; type: 'CR' | 'DR' }

const typeBadgeClass: Record<Transaction['type'], string> = {
  CR: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  DR: 'border-red-200 bg-red-50 text-red-700',
}

const AccountDetails = () => {

  const [transactions, setTransactions] = useState<Transaction[]>([])

  const [summary, setSummary] = useState([])

  useEffect(() => {
    const fetchTransactions = async () => {
      const response = await axios.get("http://localhost:3001/transactions")
      setTransactions(response.data)
    }
    fetchTransactions()
  },[])

  useEffect(() => {
    const fetchSumary = async () => {
      const response = await axios.get("http://localhost:3001/summary")
      setSummary(response.data)
    }
    fetchSumary()
  })

  return (
    <div className="dashboard-page space-y-6">
      <h1>Account Details</h1>

      <section aria-label="Account summary" className="grid gap-4 sm:grid-cols-3">
        {summary.map(({ label, value }) => (
          <Card key={label}>
            <CardContent className="space-y-1">
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-lg font-semibold tabular-nums">{value}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section aria-labelledby="last-transactions" className="space-y-3">
        <h2 id="last-transactions" className="text-lg font-semibold">
          Last 10 Transactions
        </h2>
        {/* w-0 + min-w-full keeps the wide table from stretching the page on phones; the table scrolls instead */}
        <Card className="w-0 min-w-full py-0">
          <Table className="min-w-[560px]">
            <TableHeader className="bg-muted/60">
              <TableRow>
                <TableHead className="w-12 pl-4">#</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Remarks</TableHead>
                <TableHead>Transaction Date</TableHead>
                <TableHead className="pr-4 text-right">Type</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions?.map((txn, index) => (
                <TableRow key={txn.id}>
                  <TableCell className="pl-4 text-muted-foreground">{index + 1}</TableCell>
                  <TableCell className="font-medium tabular-nums">{txn.amount}</TableCell>
                  <TableCell>{txn.remarks}</TableCell>
                  <TableCell className="tabular-nums">{txn.date}</TableCell>
                  <TableCell className="pr-4 text-right">
                    <Badge variant="outline" className={typeBadgeClass[txn.type]}>
                      {txn.type}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </section>
    </div>
  )
}

export default AccountDetails
