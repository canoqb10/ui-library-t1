import { type FC, type PropsWithChildren } from 'react';

export const Modal: FC<PropsWithChildren> = ({ children })=>{
    return (
        <div>
            Esto es un modal
            {children}
        </div>
    )
}