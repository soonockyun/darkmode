import Header from "../components/Header"
import Content from "../components/Content"
import Footer from "../components/Footer"

function Page({isDark, setIsDark}) {
  return (
    <div className="page">
      <Header isDark={isDark} />
      <Content isDark={isDark} />
      <Footer isDark={isDark} setIsDark={setIsDark} />
    </div>
  )
}

export default Page