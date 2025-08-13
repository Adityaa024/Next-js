import Image from "next/image";
import custom from './custom.module.css'
import other from './other.module.css'
import outside from '@/style/outside.module.css'

export default function Home() {
  return (
    <main>
      <h1 className={custom.main}>
        Style and Css with Next js
      </h1>
      <h2 className={other.main}>Heading 2 in mail page</h2>
      <h3 className={outside.main}>Heading 3</h3>
    </main>
  );
}
