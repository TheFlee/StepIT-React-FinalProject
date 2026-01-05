import { useDarkmode } from "./stores/darkmodeStore"
import MyNavbar from "./components/MyNavbar"
import MyFooter from "./components/MyFooter"
import Navigator from "./components/Navigator"

function App() {
  const isDarkmodeEnabled = useDarkmode(state => state.isDarkmodeEnabled)

  return (
    <div className={`${isDarkmodeEnabled ? "bg-[#181A2A]" : ""} transition-colors duration-300 min-h-screen`}>
      <MyNavbar />
      <Navigator />
      <MyFooter />
    </div>
  )
}

export default App