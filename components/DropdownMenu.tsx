interface DropdownOption {
  label: string
  value: any
}

interface Props {
  options: DropdownOption[]
  setOption: (value: any) => void
}

export default function DropdownMenu({ options, setOption }: Props) {
  const disabled = options.length <= 1;

  return (
    <div className="relative inline-flex">
      <svg
        className="w-2 h-2 absolute top-0 right-0 m-4 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 412 232"
      >
        <path
          d="M206 171.144L42.678 7.822c-9.763-9.763-25.592-9.763-35.355 0-9.763 9.764-9.763 25.592 0 35.355l181 181c4.88 4.882 11.279 7.323 17.677 7.323s12.796-2.441 17.678-7.322l181-181c9.763-9.764 9.763-25.592 0-35.355-9.763-9.763-25.592-9.763-35.355 0L206 171.144z"
          fill="#648299"
          fillRule="nonzero"
        />
      </svg>

      <select
        className="border border-foreground rounded-lg text-foreground h-8 pl-5 pr-8 hover:border-blue focus:outline-none appearance-none"
        disabled={disabled}
        onChange={(e) => {
          const selected = options[Number(e.target.value)]
          if (selected) setOption(selected.value)
        }}
      >
        {options.map((op, idx) => (
          <option className="text-foreground bg-background" key={idx} value={idx}>
            {op.label}
          </option>
        ))}
      </select>
    </div>
  )
}
