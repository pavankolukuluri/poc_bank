import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const items = [
  { value: "", label: "Select an account" },
  { value: "account1", label: "Account 1" },
  { value: "account2", label: "Account 2" },
];

const FundsTransfer = () => {
  const [data, setData] = useState({
    benificiary: "",
    amount: "",
    otpType: "sms",
    otp: "",
  });

  const [errorFields, setErrorFields] = useState({
    benificiary: "",
    amount: "",
    otp: "",
  });

  const [otpTriggered, setOtpTriggered] = useState(false);

  const triggerOtp = () => {
    setOtpTriggered(true);
  };

  const onSubmit = () => {
    console.log("FundsTransfer component state:", data);

    const isInvalidBenificiary = !data.benificiary;
    const isInvalidAmount = !data.amount;
    const isInvalidOtp = !data.otp;

    if (!data.benificiary || !data.amount || !data.otp) {
      setErrorFields({
        benificiary: isInvalidBenificiary ? "Please select a benificiary" : "",
        amount: isInvalidAmount ? "Please enter an amount" : "",
        otp: isInvalidOtp ? "Please enter the OTP" : "",
      });
      return;
    }
  };

  return (
    <div className="dashboard-page space-y-6">
      <h1>Funds Transfer</h1>

      {errorFields.benificiary && (
        <p role="alert" className="text-sm text-red-500">
          {errorFields.benificiary}
        </p>
      )}
      <Select
        items={items}
        onValueChange={(value) =>
          setData({ ...data, benificiary: value || "" })
        }
        value={data.benificiary || ""}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Input
        type="text"
        label="Amount"
        value={data.amount}
        onChange={(e) => setData({ ...data, amount: e.target.value || "" })}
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
            onChange={(e) => setData({ ...data, otp: e.target.value || "" })}
            error={errorFields.otp}
          />
          <Button onClick={onSubmit}>Transfer funds</Button>
        </>
      )}
    </div>
  );
};
export default FundsTransfer;
