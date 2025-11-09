import * as RadixSelect from '@radix-ui/react-select'
import clsx from 'clsx'
import style from './index.css'

type SelectProps = { placeholder: string } & RadixSelect.SelectProps

const Select = ({
  children,
  placeholder = 'Select value',
  ...rest
}: SelectProps) => {
  return (
    <div className={style.base}>
      <RadixSelect.Root {...rest}>
        <RadixSelect.Trigger className={style.trigger}>
          <RadixSelect.Value placeholder={placeholder} />

          <RadixSelect.Icon className={style.triggerIcon} />
        </RadixSelect.Trigger>
        {/* <RadixSelect.Portal> */}
        <RadixSelect.Content className={style.content}>
          <RadixSelect.ScrollUpButton></RadixSelect.ScrollUpButton>
          <RadixSelect.Viewport>{children}</RadixSelect.Viewport>
        </RadixSelect.Content>
        {/* </RadixSelect.Portal> */}
      </RadixSelect.Root>
    </div>
  )
}

type ItemProps = {
  className?: string
  children: RadixSelect.SelectItemProps['textValue']
} & Omit<RadixSelect.SelectItemProps, 'textValue'>

const Item = ({ value, className, children }: ItemProps) => {
  const classes = clsx(className, style.option)
  return (
    <RadixSelect.Item value={value} className={classes}>
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
      {/* <RadixSelect.ItemIndicator></RadixSelect.ItemIndicator> */}
    </RadixSelect.Item>
  )
}

Select.Item = Item

export default Select
