import { socialLinks } from '@/lib/site'

// Ícones SVG das redes. <img> simples: SVG não precisa de otimização.
export default function SocialIcons({ className = 'size-10', withHandle = false }) {
  if (withHandle) {
    return (
      <ul className="flex flex-col gap-[15px]">
        {socialLinks.map((s) => (
          <li key={s.name} className="flex items-center gap-[5px]">
            <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} de Annabia`}>
              <img src={s.icon} alt="" width={45} height={45} className={`${className} rounded-[10px] p-[1px] transition duration-300 hover:scale-110`} />
            </a>
            <span className="text-left text-complementary-white">{s.handle}</span>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className="flex space-x-4">
      {socialLinks.map((s) => (
        <li key={s.name}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} de Annabia`}>
            <img src={s.icon} alt="" width={40} height={40} className={`${className} rounded-[10px] p-[1px] transition duration-300 hover:scale-110`} />
          </a>
        </li>
      ))}
    </ul>
  )
}
