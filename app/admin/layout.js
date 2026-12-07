export const metadata = {
  title: { default: 'Admin', template: '%s | Admin annabia.design' },
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }) {
  return <div className="min-h-screen bg-complementary-white">{children}</div>
}
