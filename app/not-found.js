import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import Header from '@/components/Header'

export const metadata = {
  title: { absolute: 'Página não encontrada | annabia.design' },
  description: 'O endereço acessado não existe no portfólio de Annabia.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-complementary-black">
      <Header />
      <main className="mt-10 flex h-auto flex-1 flex-col items-center justify-center gap-5 px-4 md:h-[400px] md:flex-row md:px-0">
        <Image className="h-[200px] w-auto md:h-[300px]" src="/images/porta.webp" alt="" width={600} height={844} />
        <div className="mt-5 flex flex-col items-center justify-center text-center md:mt-0">
          <h1 className="text-[28px] leading-none text-white md:text-[36px]">
            <strong className="text-white">Opss!</strong>
          </h1>
          <p className="mt-[5px] text-[20px] leading-none text-white md:text-[24px]">
            a página <br /> não foi encontrada
          </p>
          <p className="mt-5 text-[14px] leading-none text-white md:text-[16px]">
            voltar ao
            <Link href="/sobre-mim" className="ml-1 text-white underline hover:font-bold">
              início
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
