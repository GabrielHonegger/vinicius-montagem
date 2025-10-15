import className from 'classnames';
import type { ReactNode } from 'react';

type IButtonProps = {
  xl?: boolean;
  children: ReactNode;
  className?: string;
};

const Button = (props: IButtonProps) => {
  const btnClass = className(
    'btn-primary',
    {
      'text-lg py-2 px-4': !props.xl,
      'text-xl py-4 px-6': props.xl,
    },
    props.className,
  );

  return <div className={btnClass}>{props.children}</div>;
};

export { Button };
