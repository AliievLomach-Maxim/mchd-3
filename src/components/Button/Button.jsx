import clsx from 'clsx'
import css from './Button.module.css'

const Button = ({ children, variant, radius, sm }) => {
  const clNames = clsx(
    css.button,
    variant === 'danger' ? css.danger : variant === 'info' ? css.info : css.default,
    radius && css.radius,
    sm && css.sm,
  )
  return <button className={clNames}>{children}</button>
}

export default Button
