import type { RecipeVariants } from '@vanilla-extract/recipes'
import clsx from 'clsx'
import { Slot } from 'radix-ui'
import type { ComponentPropsWithRef } from 'react'
import React from 'react'
import { base, variants } from './index.css'

type ButtonVariants = RecipeVariants<typeof variants>

export type ButtonProps = {
  asChild?: boolean
} & ButtonVariants &
  ComponentPropsWithRef<'button'>

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (props, ref) => {
    const { asChild, className, variant, active, size, ...rest } = props

    const Comp = asChild ? Slot.Root : 'button'

    const classes = clsx(base, variants({ variant, size, active }), className)

    return <Comp ref={ref} className={classes} {...rest} />
  }
)

export default Button
