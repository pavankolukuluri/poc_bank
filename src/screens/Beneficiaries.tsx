import { useEffect, useState } from "react";
import { Card } from "../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "../components/ui/table";
import axios from "axios";
import { Button } from "../components/ui/button";
import AddBeneficiary from "../components/AddBeneficiary";

type Beneficiary = {
  id: string;
  accountNumber: number;
  name: string;
};




const Beneficiaries = () => {
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchBenefieries();
  }, []);

  const fetchBenefieries = async () => {
    const response = await axios.get("http://localhost:3001/beneficiaries");
    setBeneficiaries(response.data);
  };

  const getAccountNumber = (accountNumber: number) => {
    const accountNumberStr = accountNumber.toString();
    const lastFourDigits = accountNumberStr.slice(-4);
    return `**** **** **** ${lastFourDigits}`;
  };


  const addBeneficiaryHandler = () => {
    console.log("fdjfdbieferf")
  }

  return (
    <div className="dashboard-page space-y-6">
      <section aria-labelledby="last-transactions" className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 id="last-transactions" className="text-lg font-semibold">
            My Beneficiaries
          </h2>
          {/* <Button variant="outline" onClick={addBeneficiaryHandler}>Add Beneficiary</Button> */}
          <AddBeneficiary />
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
                  <TableCell>{getAccountNumber(item?.accountNumber)}</TableCell>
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