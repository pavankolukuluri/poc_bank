import { Badge } from '../components/ui/badge'
import { Card, CardContent } from '../components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'

// Placeholder data until the accounts API (GET /accounts/:accountNo and its transactions) is connected.
const account = {
  accountNumber: 'SB1002345678',
  availableBalance: 24865075, // in paise (₹2,48,650.75)
  createdAt: '2021-01-15',
}

type Transaction = { id: string; amount: number; remarks: string; date: string; type: 'CR' | 'DR' }

const transactions: Transaction[] = [
  { id: 't1', amount: 1500000, remarks: 'Salary Credit', date: '2026-11-30', type: 'CR' },
  { id: 't2', amount: 250000, remarks: 'UPI Payment - Amazon', date: '2026-11-28', type: 'DR' },
  { id: 't3', amount: 800000, remarks: 'ATM Withdrawal', date: '2026-11-26', type: 'DR' },
  { id: 't4', amount: 5000000, remarks: 'NEFT - ABC Ltd', date: '2026-11-24', type: 'CR' },
  { id: 't5', amount: 120000, remarks: 'Mobile Recharge', date: '2026-11-22', type: 'DR' },
  { id: 't6', amount: 1200000, remarks: 'UPI Payment - Zomato', date: '2026-11-20', type: 'DR' },
  { id: 't7', amount: 7500000, remarks: 'Interest Credit', date: '2026-11-18', type: 'CR' },
  { id: 't8', amount: 345000, remarks: 'Bill Payment - Electricity', date: '2026-11-16', type: 'DR' },
  { id: 't9', amount: 500000, remarks: 'UPI Payment - Flipkart', date: '2026-11-14', type: 'DR' },
  { id: 't10', amount: 2500000, remarks: 'Fund Transfer', date: '2026-11-12', type: 'DR' },
]

const formatINR = (paise: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paise / 100)

const formatDate = (isoDate: string) =>
  new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).format(new Date(`${isoDate}T00:00:00`))

const summary = [
  { label: 'Account Number', value: account.accountNumber },
  { label: 'Available Balance', value: formatINR(account.availableBalance) },
  { label: 'Account Created On', value: formatDate(account.createdAt) },
]

const typeBadgeClass: Record<Transaction['type'], string> = {
  CR: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  DR: 'border-red-200 bg-red-50 text-red-700',
}

const AccountDetails = () => {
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
              {transactions.slice(0, 10).map((txn, index) => (
                <TableRow key={txn.id}>
                  <TableCell className="pl-4 text-muted-foreground">{index + 1}</TableCell>
                  <TableCell className="font-medium tabular-nums">{formatINR(txn.amount)}</TableCell>
                  <TableCell>{txn.remarks}</TableCell>
                  <TableCell className="tabular-nums">{formatDate(txn.date)}</TableCell>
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
