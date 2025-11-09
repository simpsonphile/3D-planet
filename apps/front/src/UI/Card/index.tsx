import type { RecipeVariants } from '@vanilla-extract/recipes'
import clsx from 'clsx'
import { Slot } from 'radix-ui'
import type { ComponentPropsWithRef } from 'react'
import React from 'react'
import { base, variants } from './index.css'

type CardVariants = RecipeVariants<typeof variants>

export type CardProps = {
  asChild?: boolean
} & CardVariants &
  ComponentPropsWithRef<'div'>

const Button = React.forwardRef<HTMLDivElement, CardProps>((props, ref) => {
  const { asChild, className, variant, ...rest } = props

  const Comp = asChild ? Slot.Root : 'div'

  const classes = clsx(base, className, variants({ variant }))

  return <Comp ref={ref} className={classes} {...rest} />
})

export default Button
