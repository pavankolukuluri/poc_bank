import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { useNavigate } from "react-router";
import type { TransferReceipt } from "./Receipt";
import { createTransaction, fetchBeneficiaries } from "../services/api";
import type { Beneficiary } from "../types/apiTypes";

const MAX_OTP_ATTEMPTS = 3;

const FundsTransfer = () => {
  const navigate = useNavigate();
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);

  useEffect(() => {
    (async function () {
      const resp = await fetchBeneficiaries();
      if(resp.success) {
        setBeneficiaries((resp.data || []) as Beneficiary[]);
      }
    })()
  }, []);

  const [data, setData] = useState({
    beneficiary: "",
    amount: "",
    otpType: "sms",
    otp: "",
  });

  const [errorFields, setErrorFields] = useState({
    beneficiary: "",
    amount: "",
    otp: "",
  });

  const [otpTriggered, setOtpTriggered] = useState(false);
  const [otpAttempts, setOtpAttempts] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const triggerOtp = () => {
    if(isNaN(Number(data.amount))){
      setErrorFields({
        beneficiary: "Please select a beneficiary",
        amount: "Please enter an valid amount" ,
        otp: "",
      });
      return;
    }
     setErrorFields({
        beneficiary: "",
        amount: "" ,
        otp: "",
      });
    setOtpTriggered(true);
  };

  const onSubmit = async () => {
    if (isSubmitting) {
      return;
    }

    const beneficiary = beneficiaries.find(
      (item) => item.id === data.beneficiary,
    );
    const isInvalidBeneficiary = !beneficiary;
    const amount = Number(data.amount);
    const isInvalidAmount = isNaN(amount) || amount <= 0;
    const isInvalidOtp = !data.otp;

    if (isInvalidBeneficiary || isInvalidAmount || isInvalidOtp) {
      setErrorFields({
        beneficiary: isInvalidBeneficiary ? "Please select a beneficiary" : "",
        amount: isInvalidAmount ? "Please enter a valid amount" : "",
        otp: isInvalidOtp ? "Please enter the OTP" : "",
      });
      return;
    }

    if(!isNaN(Number(data.amount))){
      setErrorFields({
        beneficiary: "Please select a beneficiary",
        amount: "Please enter an valid amount" ,
        otp: "",
      });
      return;
    }

    if (otpAttempts >= MAX_OTP_ATTEMPTS) {
      return;
    }

    if (data.otp !== "1234") {
      const attempts = otpAttempts + 1;
      setOtpAttempts(attempts);
      setErrorFields((current) => ({
        ...current,
        otp:
          attempts >= MAX_OTP_ATTEMPTS
            ? "Maximum OTP attempts reached. You cannot retry this transfer."
            : `Invalid OTP. ${MAX_OTP_ATTEMPTS - attempts} attempts remaining.`,
      }));
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    let transaction;
    try {
      transaction = await createTransaction({
        amount,
        remarks: `Fund Transfer - ${beneficiary.name}`,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        type: "DR",
      });
    } catch {
      setSubmitError("Unable to complete the transfer. Please try again.");
      setIsSubmitting(false);
      return;
    }
    setIsSubmitting(false);
    const receipt: TransferReceipt = {
      amount: data.amount,
      beneficiaryName: beneficiary.name,
      beneficiaryAccount: beneficiary.accountNumber,
      transactionId: String(transaction.id),
      date: new Date().toLocaleString(),
      otpType: data.otpType,
    };
    navigate("/receipt", { state: { receipt } });
  };

  return (
    <div className="dashboard-page space-y-6">
      <h1>Funds Transfer</h1>

      {errorFields.beneficiary && (
        <p role="alert" className="text-sm text-red-500">
          {errorFields.beneficiary}
        </p>
      )}
      {submitError && (
        <p role="alert" className="text-sm text-red-500">
          {submitError}
        </p>
      )}
      <Select
        value={data.beneficiary}
        onValueChange={(value) =>
          setData((current) => ({ ...current, beneficiary: value ?? "" }))
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Select a beneficiary">
            {beneficiaries.find((item) => item.id === data.beneficiary)?.name}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {beneficiaries.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {item.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Input
        type="number"
        min="0.01"
        step="0.01"
        inputMode="decimal"
        label="Amount"
        value={data.amount}
        onChange={(e) => setData({ ...data, amount: e.target.value })}
        error={errorFields.amount}
      />
      <div className="flex items-center space-x-2">
        <input
          type="radio"
          name="otpType"
          value="sms"
          id="sms"
          checked={data.otpType === "sms"}
          onChange={() => setData({ ...data, otpType: "sms" })}
        />
        <label htmlFor="sms">SMS</label>
      </div>
      <div className="flex items-center space-x-2">
        <input
          type="radio"
          name="otpType"
          value="email"
          id="email"
          checked={data.otpType === "email"}
          onChange={() => setData({ ...data, otpType: "email" })}
        />
        <label htmlFor="email">Email</label>
      </div>
      <Button onClick={triggerOtp}>Send OTP</Button>
      {otpTriggered && (
        <>
          <Input
            type="text"
            label="Enter OTP"
            value={data.otp}
            disabled={otpAttempts >= MAX_OTP_ATTEMPTS}
            onChange={(e) => {
              setData({ ...data, otp: e.target.value });
              setErrorFields((current) => ({ ...current, otp: "" }));
            }}
            error={errorFields.otp}
          />
          <p className="text-sm text-muted-foreground">
            {MAX_OTP_ATTEMPTS - otpAttempts} of {MAX_OTP_ATTEMPTS} attempts
            remaining
          </p>
          <Button
            onClick={onSubmit}
            disabled={otpAttempts >= MAX_OTP_ATTEMPTS || isSubmitting}
          >
            Transfer funds
          </Button>
        </>
      )}
    </div>
  );
};
export default FundsTransfer;
