import { type FC, type PropsWithChildren } from 'react';

export const Card: FC<PropsWithChildren> = ({ children })=>{
    return (
        <div>
            Esto es un card
            {children}
        </div>
    )
}