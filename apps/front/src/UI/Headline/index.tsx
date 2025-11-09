import type { RecipeVariants } from '@vanilla-extract/recipes'
import clsx from 'clsx'
import type { ComponentPropsWithRef } from 'react'
import { base, variants } from './index.css'

type HeadlineVariants = RecipeVariants<typeof variants>

type HeadlineProps = {
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5'
} & HeadlineVariants &
  ComponentPropsWithRef<'p'>

const Headline = (props: HeadlineProps) => {
  const { as = 'p', size, className, ...rest } = props

  const classes = clsx(base, variants({ size }), className)

  const Comp = as

  return <Comp {...rest} className={classes} />
}

export default Headline
