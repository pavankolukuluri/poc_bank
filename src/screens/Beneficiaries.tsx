import { useEffect, useState } from "react";
import { Card } from "../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "../components/ui/table";
import AddBeneficiary from "../components/AddBeneficiary";

import { fetchBeneficiaries } from "../services/api";
import type { Beneficiary } from "../types/apiTypes";

const Beneficiaries = () => {
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const fetchCall = async function () {
      const resp = await fetchBeneficiaries();
      if(resp.success) {
        setBeneficiaries((resp.data || []) as Beneficiary[]);
      }
    }
  useEffect(() => {
    fetchCall();
  }, []);

  const getAccountNumber = (accountNumber: number) => {
    const accountNumberStr = accountNumber.toString();
    const lastFourDigits = accountNumberStr.slice(-4);
    return `**** **** **** ${lastFourDigits}`;
  };


  return (
    <div className="dashboard-page space-y-6">
      <section aria-labelledby="last-transactions" className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 id="last-transactions" className="text-lg font-semibold">
            My Beneficiaries
          </h2>
          <AddBeneficiary onAdded={fetchCall} />
        </div>
       
        <Card className="w-0 min-w-full py-0">
          <Table className="min-w-[560px]">
            <TableBody>
              {beneficiaries?.map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell className="pl-4 text-muted-foreground">
                    {index + 1}
                  </TableCell>
                  <TableCell className="font-medium tabular-nums">
                    {item?.name}
                  </TableCell>
                  <TableCell>{getAccountNumber(Number(item?.accountNumber)|| 0)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </section>
    </div>
  );
};
export default Beneficiaries;