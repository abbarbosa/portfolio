import Image from 'next/image'
import SocialIcons from './SocialIcons'

export default function Footer() {
  return (
    <footer className="mt-[100px] flex w-full flex-col items-center justify-center bg-complementary-black pb-10">
      <hr className="w-full border-complementary-white" />
      <div className="mt-10 flex flex-col items-center justify-center gap-[5%] sm:flex-row sm:gap-16">
        <Image src="/images/logo.png" alt="annabia.design" width={498} height={268} className="mb-4 h-[100px] w-auto sm:mb-0" />
        <SocialIcons />
      </div>
      <p className="mt-8 text-sm text-complementary-white/70">© {new Date().getFullYear()} Anna Beatriz Barbosa</p>
    </footer>
  )
}
