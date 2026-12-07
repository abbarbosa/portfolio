'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, A11y, Navigation, Pagination } from 'swiper/modules'
import ProjectImage from './ProjectImage'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const common = {
  modules: [Navigation, Pagination, Autoplay, A11y],
  loop: true,
  autoplay: { delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true },
  navigation: true,
  pagination: { clickable: true },
  a11y: { prevSlideMessage: 'Anterior', nextSlideMessage: 'Próximo', paginationBulletMessage: 'Ir para o slide {{index}}' },
}

// "Histórico" da página Sobre mim.
export function HistoryCarousel({ items }) {
  return (
    <Swiper {...common} spaceBetween={10} slidesPerView={1} breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}>
      {items.map((item) => (
        <SwiperSlide key={item.src}>
          <figure className="group relative h-[640px] w-full overflow-hidden rounded-[20px]">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <figcaption className="absolute inset-0 flex flex-col items-center justify-center gap-[50px] bg-black/50 text-center text-lg font-semibold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="text-white">{item.caption}</span>
              {item.note && <span className="text-[16px] text-complementary-white">{item.note}</span>}
            </figcaption>
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

// Posts de um cliente na página Social media.
export function PostsCarousel({ images, title }) {
  return (
    <Swiper {...common} spaceBetween={30} slidesPerView={1} breakpoints={{ 1024: { slidesPerView: 2 } }}>
      {images.map((src, i) => (
        <SwiperSlide key={src}>
          <div className="relative aspect-square w-full overflow-hidden">
            <ProjectImage src={src} alt={`${title} — post ${i + 1}`} fill sizes="(min-width: 1024px) 380px, 90vw" className="object-contain" />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
