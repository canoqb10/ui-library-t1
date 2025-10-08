import { type FC, type PropsWithChildren } from 'react';

export const Input: FC<PropsWithChildren> = ({ children })=>{
    return (
        <div>
            <input type={'text'} className='rounded-lg border-2 py-1 px-4'/>
            {children}
        </div>
    )
}