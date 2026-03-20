import Header from "@/components/header"
import MenuSection from "@/components/menu-section"
import Footer from "@/components/footer"

export const metadata = {
  title: "Restaurant Menu | Villa Kathreyna",
  description: "Explore our authentic Filipino cuisine menu at Villa Kathreyna Restaurant",
}

export default function MenuPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <MenuSection />
      <Footer />
    </main>
  )
}
