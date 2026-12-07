import Image from 'next/image'

export default function ComingSoon({ title }) {
  return (
    <div>
      {title && <h2 className="mb-2 text-xl font-bold">{title}</h2>}
      <div className="flex h-[500px] flex-col bg-complementary-black">
        <div className="mt-5 flex flex-grow flex-col items-center justify-center gap-5 px-4">
          <Image src="/images/em-breve.webp" alt="" width={400} height={400} className="h-[100px] w-auto md:h-[150px] lg:h-[200px]" />
          <div className="text-center">
            <p className="text-[28px] leading-none text-white md:text-[36px]">
              <strong className="text-white">Opss!</strong>
            </p>
            <p className="mt-2 text-[20px] leading-none text-white md:text-[24px]">a página ainda não está pronta</p>
          </div>
        </div>
      </div>
    </div>
  )
}
