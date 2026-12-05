

import { useState, type FormEvent } from "react"
import { createBeneficiary } from "../services/api"
import { Button } from "./ui/button"
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"
import { Field, FieldGroup } from "./ui/field"
import { Input } from "./ui/input"

type AddBeneficiaryProps = {
  onAdded: () => Promise<void>;
};

const AddBeneficiary = ({ onAdded }: AddBeneficiaryProps) => {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [accountNumber, setAccountNumber] = useState("")
  const [error, setError] = useState("")

  const addBeneficiary = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")
    try {
      await createBeneficiary({ name, accountNumber })
      await onAdded()
      setName("")
      setAccountNumber("")
      setOpen(false)
    } catch {
      setError("Unable to add beneficiary. Please try again.")
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline">Add Beneficiary</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={addBeneficiary}>
          <DialogHeader>
            <DialogTitle>Add Beneficiary</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Input
                id="name-1"
                name="name"
                label="Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </Field>
            <Field>
              <Input
                id="account-number"
                name="accountNumber"
                label="Account Number"
                value={accountNumber}
                onChange={(event) => setAccountNumber(event.target.value)}
                required
              />
            </Field>
          </FieldGroup>
          {error && <p role="alert">{error}</p>}
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Add</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddBeneficiary
