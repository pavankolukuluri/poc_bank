import axios from "axios";
import type { Beneficiary } from "../types/apiTypes";

type User = {
  id: string;
  username: string;
  password: string;
  name: string;
  email: string;
};

type Transaction = {
  id: string | number;
  amount: number;
  remarks: string;
  date: string;
  type: "CR" | "DR";
};

type NewTransaction = Omit<Transaction, "id">;

type Beneficiary = {
  id: string;
  accountNumber: string;
  name: string;
};

type NewBeneficiary = Omit<Beneficiary, "id">;

const authenticateUser = async (
  customerId: string,
  password: string,
): Promise<User> => {
  const { data: users } = await axios.get<User[]>(
    "http://localhost:3001/users",
  );
  const user = users.find(
    (record) => record.username === customerId && record.password === password,
  );

  if (!user) {
    return {
      success: false,
      message: "Invalid customer ID or password.",
    } as any;
  }

  return { success: true, data: user } as any;
};

const fetchUser = async (id: string): Promise<User> => {
  const { data: user } = await axios.get<User>(
    `http://localhost:3001/users/${id}`,
  );
  return user;
};

const createTransaction = async (
  transaction: NewTransaction,
): Promise<Transaction> => {
  const { data } = await axios.post<Transaction>(
    "http://localhost:3001/transactions",
    transaction,
  );
  return data;
};

const createBeneficiary = async (
  beneficiary: NewBeneficiary,
): Promise<Beneficiary> => {
  const { data } = await axios.post<Beneficiary>(
    "http://localhost:3001/beneficiaries",
    beneficiary,
  );
  return data;
};

const fetchBeneficiaries = async (): Promise<{ data?: Beneficiary[]; success: boolean, error?: string }> => {
  const { data } = await axios.get<Beneficiary[]>(
    "http://localhost:3001/beneficiaries",
  );

  if (!data) {
    return { success: false, error: "Failed to fetch beneficiaries." };
  }

  return {data, success: true};
}

export { authenticateUser, createTransaction, fetchUser, fetchBeneficiaries, createBeneficiary };
