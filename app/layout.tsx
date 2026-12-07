import './style.css';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'Our Wedding | 26.06.2027',description:'Μια ημέρα, μια ζωή μαζί.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="el"><body>{children}</body></html>}
