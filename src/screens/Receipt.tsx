import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { useLocation } from "react-router";

export type TransferReceipt = {
  amount: string;
  beneficiaryName: string;
  beneficiaryAccount: string;
  transactionId: string;
  date: string;
  otpType: string;
};

const Receipt = () => {
  const location = useLocation();
  const receipt = (
    location.state as { receipt?: TransferReceipt } | null
  )?.receipt;

  return (
    <div className="dashboard-page space-y-6">
      {receipt ? (
        <>
          <div role="status" className="space-y-2">
            <h1 className="text-xl font-semibold text-green-700">
              Transfer successful
            </h1>
            <p>Your funds transfer has been completed.</p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Transaction receipt</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-3 sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">Amount</dt>
                  <dd>{receipt.amount}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Beneficiary</dt>
                  <dd>{receipt.beneficiaryName}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Account number</dt>
                  <dd>{receipt.beneficiaryAccount}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Transaction ID</dt>
                  <dd>{receipt.transactionId}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Date</dt>
                  <dd>{receipt.date}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">OTP delivery</dt>
                  <dd>{receipt.otpType.toUpperCase()}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </>
      ) : (
        <>
          <h1>Transaction receipt</h1>
          <p>No completed transfer receipt is available.</p>
        </>
      )}
    </div>
  );
};
export default Receipt;