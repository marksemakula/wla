interface TabsProps<T extends string> {
  readonly label: string
  readonly options: readonly { readonly id: T, readonly name: string }[]
  readonly current: T
  readonly onChange: (id: T) => void
}

/** A row of buttons in which one is always chosen. */
export function Tabs<T extends string>({ label, options, current, onChange }: TabsProps<T>) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {options.map(({ id, name }) => (
        <button key={id} type="button" className="tab" aria-pressed={id === current} onClick={() => onChange(id)}>{name}</button>
      ))}
    </div>
  )
}
