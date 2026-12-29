"use client"

import * as React from "react"
import { ArrowLeftRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { money, type Account } from "./data"

export type Move = { from: string; to: string; amount: number }

type MoveMoneyProps = {
  accounts: Account[]
  from?: string
  onMove: (move: Move) => void
}

export function MoveMoney({ accounts, from, onMove }: MoveMoneyProps) {
  const [open, setOpen] = React.useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="sm" />}>
        <ArrowLeftRightIcon data-icon="inline-start" />
        Move money
      </DialogTrigger>
      <DialogContent>
        <MoveForm
          accounts={accounts}
          from={from ?? accounts[0].id}
          onMove={(move) => {
            onMove(move)
            setOpen(false)
          }}
        />
      </DialogContent>
    </Dialog>
  )
}

function MoveForm({ accounts, from, onMove }: Required<MoveMoneyProps>) {
  const [source, setSource] = React.useState(from)
  const [target, setTarget] = React.useState(
    accounts.find((account) => account.id !== from)?.id ?? ""
  )
  const [text, setText] = React.useState("")
  const [tried, setTried] = React.useState(false)
  const id = React.useId()

  const amount = Number(text.replace(/,/g, ""))
  const available = accounts.find((account) => account.id === source)?.balance ?? 0
  const errors = {
    target: source === target ? "Choose a different account to move it to." : null,
    amount: !(amount > 0)
      ? "Enter how much to move, like 250."
      : amount > available
        ? `That's more than the ${money(available)} in this account.`
        : null,
  }
  const items = accounts.map(({ id: value, name }) => ({ value, label: name }))

  const picker = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    error: string | null = null
  ) => (
    <Field data-invalid={(tried && error) || undefined}>
      <FieldLabel htmlFor={`${id}-${label}`}>{label}</FieldLabel>
      <Select items={items} value={value} onValueChange={(next) => next && onChange(next)}>
        <SelectTrigger
          id={`${id}-${label}`}
          aria-invalid={(tried && error !== null) || undefined}
          className="w-full text-foreground"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {accounts.map((account) => (
            <SelectItem key={account.id} value={account.id}>
              {account.name}
              <span className="ml-auto text-muted-foreground">{money(account.balance)}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {tried && error && <FieldError>{error}</FieldError>}
    </Field>
  )

  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (errors.target || errors.amount) return setTried(true)
        onMove({ from: source, to: target, amount })
      }}
    >
      <DialogHeader>
        <DialogTitle>Move money</DialogTitle>
        <DialogDescription>
          Between your own accounts it arrives straight away.
        </DialogDescription>
      </DialogHeader>
      <FieldGroup className="gap-4">
        {picker("From", source, setSource)}
        {picker("To", target, setTarget, errors.target)}
        <Field data-invalid={(tried && errors.amount) || undefined}>
          <FieldLabel htmlFor={`${id}-amount`}>Amount</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>£</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput
              id={`${id}-amount`}
              inputMode="decimal"
              placeholder="0.00"
              value={text}
              aria-invalid={(tried && errors.amount !== null) || undefined}
              onChange={(event) => setText(event.target.value)}
              className="text-foreground"
            />
          </InputGroup>
          {tried && errors.amount && <FieldError>{errors.amount}</FieldError>}
        </Field>
      </FieldGroup>
      <DialogFooter>
        <DialogClose render={<Button variant="outline" type="button" />}>Cancel</DialogClose>
        <Button type="submit">
          {amount > 0 ? `Move ${money(amount)}` : "Move money"}
        </Button>
      </DialogFooter>
    </form>
  )
}
