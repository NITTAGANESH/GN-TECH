// One entry per mobile number among billed customers; bills arrive newest first.
export default function billedContacts(bills) {
  const byPhone = new Map()
  for (const b of bills) {
    const entry = byPhone.get(b.customer_phone)
    if (entry) entry.bills += 1
    else byPhone.set(b.customer_phone, { name: b.customer_name, phone: b.customer_phone, bills: 1 })
  }
  return [...byPhone.values()]
}
